import "server-only";

import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { redisProtectionCommand } from "./owner-pin-protection";
import { appendRentalEvent, type RentalEvents, type RentalTenancy } from "./rental-data";

const releaseLease = `
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('DEL', KEYS[1])
end
return 0
`;

export class RentalMutationError extends Error {}

export async function withRentalMutation<T>(tenancy: RentalTenancy, action: () => Promise<T>) {
  const key = `rental-mutation:v1:{${tenancy.propertyId}}:${tenancy.id}`;
  const lease = randomUUID();
  const command = ["SET", key, lease, "NX", "PX", "120000"];
  let result = await redisProtectionCommand(command);
  for (let attempt = 0; result === null && attempt < 4; attempt++) {
    await delay(250 * (attempt + 1));
    result = await redisProtectionCommand(command);
  }
  if (result === null) throw new RentalMutationError("Trwa zapisywanie zmian. Spróbuj ponownie za chwilę.");
  if (result !== "OK") throw new Error("Rental update lock unavailable");
  try {
    return await action();
  } finally {
    await redisProtectionCommand(["EVAL", releaseLease, "1", key, lease]);
  }
}

export async function appendRentalEventOnce<K extends keyof RentalEvents>(
  tab: K, event: RentalEvents[K], tenancy: RentalTenancy,
) {
  const key = `rental-event:v1:{${event.propertyId}}:${event.tenancyId}:${event.eventId}`;
  const lease = randomUUID();
  const result = await redisProtectionCommand(["SET", key, lease, "NX", "EX", "604800"]);
  if (result === null) {
    throw new RentalMutationError("Zapis oczekuje na potwierdzenie. Spróbuj ponownie za chwilę w tym samym formularzu.");
  }
  if (result !== "OK") throw new Error("Rental event reservation unavailable");

  let retainReservation = false;
  try {
    await appendRentalEvent(tab, event, tenancy, () => {
      retainReservation = true;
    });
    retainReservation = false;
  } finally {
    // Keep an uncertain append reserved so retries can reconcile by event ID.
    if (!retainReservation) await redisProtectionCommand(["EVAL", releaseLease, "1", key, lease]);
  }
}
