import "server-only";

import { normalizeOfferNumber } from "./property-video/validation";

export const ownerReportTabs = {
  Statistics: ["offerId", "olxViews", "otodomViews", "inquiries", "scheduledViewings", "completedViewings", "updatedAt"],
  Viewings: ["offerId", "date", "status", "feedback"],
  Progress: ["offerId", "stageId", "state", "note"],
  Updates: ["offerId", "date", "message"],
} as const;

export const ownerReportStages = [
  { id: "preparation", label: "Przygotowanie" },
  { id: "publication", label: "Publikacja" },
  { id: "marketing", label: "Marketing" },
  { id: "viewings", label: "Prezentacje" },
  { id: "tenant-selection", label: "Wybór najemcy" },
  { id: "agreement", label: "Podpisanie umowy" },
  { id: "handover", label: "Przekazanie nieruchomości" },
] as const;

export type OwnerReportStageId = (typeof ownerReportStages)[number]["id"];

type Statistics = {
  olxViews: number | null;
  otodomViews: number | null;
  inquiries: number | null;
  scheduledViewings: number | null;
  completedViewings: number | null;
  updatedAt: string | null;
};

type Viewing = { date: string; status: string; feedback: string | null };
type Progress = { stageId: OwnerReportStageId; state: "done" | "current" | "pending"; note: string | null };
type Update = { date: string; message: string };

export type OwnerReportData = {
  statistics: Statistics | null;
  viewings: Viewing[];
  progress: Progress[];
  updates: Update[];
};

const recordLimit = 50;
const statusLimit = 80;
const detailLimit = 500;

export function isCanonicalOfferId(value: unknown): value is string {
  return typeof value === "string" && normalizeOfferNumber(value) === value;
}

function getPropertyRows(tab: unknown, columns: readonly string[], offerId: string): unknown[][] | null {
  if (!Array.isArray(tab)) return null;

  const [header, ...rows] = tab;
  if (!Array.isArray(header) || header.length !== columns.length ||
    !columns.every((column, index) => header[index] === column)) return null;

  return rows.filter((row): row is unknown[] =>
    Array.isArray(row) && row.length <= columns.length && row[0] === offerId);
}

function parseDate(value: unknown): string | null {
  if (typeof value !== "string" || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value) ||
    value.startsWith("0000-")) return null;

  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : value;
}

function parseMetric(value: unknown): number | null | undefined {
  if (value === undefined || value === null || value === "") return null;

  const metric = typeof value === "string" && value.length <= 16 && /^(0|[1-9][0-9]*)$/.test(value)
    ? Number(value)
    : value;
  return typeof metric === "number" && Number.isSafeInteger(metric) && metric >= 0 ? metric : undefined;
}

function parseText(value: unknown, limit: number): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string" || value.length > limit) return undefined;
  return value.trim() || null;
}

function parseStatistics(row: unknown[]): Statistics | null {
  const [, rawOlxViews, rawOtodomViews, rawInquiries, rawScheduled, rawCompleted, rawUpdatedAt] = row;
  const olxViews = parseMetric(rawOlxViews);
  const otodomViews = parseMetric(rawOtodomViews);
  const inquiries = parseMetric(rawInquiries);
  const scheduledViewings = parseMetric(rawScheduled);
  const completedViewings = parseMetric(rawCompleted);
  if (olxViews === undefined || otodomViews === undefined || inquiries === undefined ||
    scheduledViewings === undefined || completedViewings === undefined) return null;

  const updatedAt = parseDate(rawUpdatedAt);
  if (rawUpdatedAt !== undefined && rawUpdatedAt !== null && rawUpdatedAt !== "" && !updatedAt) return null;

  if (olxViews === null && otodomViews === null && inquiries === null &&
    scheduledViewings === null && completedViewings === null && updatedAt === null) return null;

  return { olxViews, otodomViews, inquiries, scheduledViewings, completedViewings, updatedAt };
}

function parseViewing([, rawDate, rawStatus, rawFeedback]: unknown[]): Viewing | null {
  const date = parseDate(rawDate);
  const status = parseText(rawStatus, statusLimit);
  const feedback = parseText(rawFeedback, detailLimit);
  return date && status && feedback !== undefined ? { date, status, feedback } : null;
}

function parseProgress([, rawStageId, state, rawNote]: unknown[]): Progress | null {
  const stage = ownerReportStages.find(({ id }) => id === rawStageId);
  const note = parseText(rawNote, detailLimit);
  if (!stage || note === undefined || (state !== "done" && state !== "current" && state !== "pending")) {
    return null;
  }
  return { stageId: stage.id, state, note };
}

function parseUpdate([, rawDate, rawMessage]: unknown[]): Update | null {
  const date = parseDate(rawDate);
  const message = parseText(rawMessage, detailLimit);
  return date && message ? { date, message } : null;
}

function isValid<T>(entry: T | null): entry is T {
  return entry !== null;
}

export function parseOwnerReport(tabs: unknown, offerId: string): OwnerReportData | null {
  if (!isCanonicalOfferId(offerId) || typeof tabs !== "object" || tabs === null || Array.isArray(tabs)) return null;

  const workbook = tabs as Record<string, unknown>;
  const statistics = getPropertyRows(workbook.Statistics, ownerReportTabs.Statistics, offerId);
  const viewings = getPropertyRows(workbook.Viewings, ownerReportTabs.Viewings, offerId);
  const progress = getPropertyRows(workbook.Progress, ownerReportTabs.Progress, offerId);
  const updates = getPropertyRows(workbook.Updates, ownerReportTabs.Updates, offerId);
  if (!statistics || !viewings || !progress || !updates) return null;

  const statisticsEntries = statistics.map(parseStatistics).filter(isValid);
  const progressByStage = new Map<OwnerReportStageId, Progress | null>();
  for (const entry of progress.map(parseProgress).filter(isValid)) {
    progressByStage.set(entry.stageId, progressByStage.has(entry.stageId) ? null : entry);
  }

  return {
    statistics: statisticsEntries.length === 1 ? statisticsEntries[0] : null,
    viewings: viewings.map(parseViewing).filter(isValid)
      .sort((a, b) => a.date.localeCompare(b.date)).slice(-recordLimit),
    progress: ownerReportStages.map(({ id }) => progressByStage.get(id) ?? null).filter(isValid),
    updates: updates.map(parseUpdate).filter(isValid)
      .sort((a, b) => b.date.localeCompare(a.date)).slice(0, recordLimit),
  };
}
