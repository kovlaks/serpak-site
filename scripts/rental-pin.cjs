const { createHmac } = require("node:crypto");

function readHidden(prompt, maxLength) {
  return new Promise((resolve, reject) => {
    const input = process.stdin;
    let value = "";
    process.stderr.write(prompt);
    input.setRawMode(true);
    input.setEncoding("utf8");
    input.resume();

    function finish(cancelled) {
      input.removeListener("data", handleInput);
      input.setRawMode(false);
      input.pause();
      process.stderr.write("\n");
      if (cancelled) reject(new Error("Anulowano."));
      else resolve(value);
    }

    function handleInput(chunk) {
      for (const character of chunk) {
        if (character === "\u0003" || character === "\u0004") return finish(true);
        if (character === "\r" || character === "\n") return finish(false);
        if (character === "\b" || character === "\u007f") value = value.slice(0, -1);
        else if (value.length < maxLength + 1) value += character;
      }
    }

    input.on("data", handleInput);
  });
}

async function main() {
  const [propertyId, tenancyId] = process.argv.slice(2);
  if (process.argv.length !== 4 || !/^[0-9]{2}[A-Z]-[0-9]{4}$/.test(propertyId ?? "") ||
      !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(tenancyId ?? "") || !process.stdin.isTTY) {
    throw new Error("Uruchom w terminalu: node scripts/rental-pin.cjs ID_NIERUCHOMOŚCI ID_NAJMU");
  }

  const ownerPin = await readHidden("Obecny PIN właściciela: ", 6);
  const tenantPin = await readHidden("Nowy PIN najemcy: ", 6);
  const secret = await readHidden("Obecny OWNER_SESSION_SECRET: ", 64);
  if (!/^\d{6}$/.test(ownerPin) || !/^\d{6}$/.test(tenantPin) || ownerPin === tenantPin ||
      !/^[a-f0-9]{64}$/i.test(secret)) {
    throw new Error("Wymagane są różne sześciocyfrowe PIN-y i istniejący 64-znakowy klucz HEX.");
  }

  // Keep the versioned payload aligned with createTenantPinHash in lib/rental-access.ts.
  const hash = createHmac("sha256", Buffer.from(secret, "hex"))
    .update(JSON.stringify(["rental-tenant-pin-v1", propertyId, tenancyId, tenantPin]))
    .digest("hex");
  process.stdout.write(`${hash}\n`);
}

main().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
