import type { AgencySettlement } from "./agency-settlements";

export type AgencyInstallment = AgencySettlement & { installment: string; agreementId: string };

type Installment = {
  record: AgencyInstallment;
  number: number;
  declaredCount?: number;
};

type InstallmentGroup = {
  kind: "group";
  title: string;
  records: AgencyInstallment[];
};

type SettlementEntry = InstallmentGroup | { kind: "individual"; record: AgencySettlement };

function hasInstallment(record: AgencySettlement): record is AgencyInstallment {
  return Boolean(record.installment && record.agreementId);
}

function installmentTitle(description: string, installment: string) {
  const [number, count] = installment.split("/");
  // The documented description convention permits a trailing installment label.
  const suffix = /(?:\s+([-–—]\s*|\()?|,\s*)rata\s+([1-9]\d*)(?:\s*\/\s*([1-9]\d*))?(\))?$/i.exec(description);
  if (!suffix || suffix[2] !== number || (suffix[3] && suffix[3] !== count)) return description;
  if ((suffix[1] === "(") !== (suffix[4] === ")")) return description;
  return description.slice(0, suffix.index).trim() || description;
}

export function groupAgencySettlements(records: AgencySettlement[]): SettlementEntry[] {
  const candidates = new Map<string, { title: string; installments: Installment[] }>();
  for (const record of records) {
    if (!hasInstallment(record)) continue;

    // The settlement ID identifies a row. A common agreement and title identify a
    // candidate schedule, and competing installment numbers make it ambiguous.
    const title = installmentTitle(record.description, record.installment);
    const key = JSON.stringify([record.agreementId, title]);
    const candidate = candidates.get(key) ?? { title, installments: [] };
    const [number, declaredCount] = record.installment.split("/").map(Number);
    candidate.installments.push({ record, number, declaredCount });
    candidates.set(key, candidate);
  }

  const groups = new Map<AgencySettlement, InstallmentGroup>();
  for (const { title, installments } of candidates.values()) {
    const count = installments.length;
    if (count === 1 && installments[0].declaredCount !== 1) continue;

    const numbers = new Set(installments.map(({ number }) => number));
    if (numbers.size !== count || installments.some(({ number, declaredCount }) =>
      number > count || (declaredCount !== undefined && declaredCount !== count))) continue;

    const group: InstallmentGroup = { kind: "group", title, records: installments.map(({ record }) => record) };
    for (const record of group.records) groups.set(record, group);
  }

  return records.flatMap<SettlementEntry>((record) => {
    const group = groups.get(record);
    if (!group) return [{ kind: "individual", record }];
    return group.records[0] === record ? [group] : [];
  });
}
