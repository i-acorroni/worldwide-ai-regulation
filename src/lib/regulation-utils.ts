import type {
  AIRegulation,
  InstrumentType,
  RegulationStatus,
  SourceType,
} from "@/data/regulations";

export type FilterState = {
  query: string;
  region: string;
  status: "all" | RegulationStatus;
  instrumentType: "all" | InstrumentType;
};

export const allFilterValue = "all";

export const statusLabels: Record<RegulationStatus, string> = {
  in_force: "In force",
  enacted: "Enacted",
  proposed: "Proposed",
  draft: "Draft",
  repealed: "Repealed",
  unknown: "Unknown",
};

export const instrumentTypeLabels: Record<InstrumentType, string> = {
  law: "Law",
  regulation: "Regulation",
  executive_order: "Executive order",
  framework: "Framework",
  guidance: "Guidance",
  bill: "Bill",
  other: "Other",
};

export const sourceTypeLabels: Record<SourceType, string> = {
  official: "Official",
  secondary_tracker: "Secondary tracker",
  manual_review: "Manual review",
};

export function hasValidCoordinates(regulation: AIRegulation) {
  return (
    Number.isFinite(regulation.latitude) &&
    Number.isFinite(regulation.longitude) &&
    regulation.latitude >= -90 &&
    regulation.latitude <= 90 &&
    regulation.longitude >= -180 &&
    regulation.longitude <= 180
  );
}

export function isValidHttpUrl(url: string | undefined) {
  if (!url) {
    return false;
  }

  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function formatDate(value: string | undefined) {
  if (!value) {
    return "Not recorded";
  }

  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

export function filterRegulations(
  regulations: AIRegulation[],
  filters: FilterState,
) {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return regulations.filter((regulation) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      regulation.country.toLowerCase().includes(normalizedQuery) ||
      regulation.regulationName.toLowerCase().includes(normalizedQuery);

    const matchesRegion =
      filters.region === allFilterValue || regulation.region === filters.region;

    const matchesStatus =
      filters.status === allFilterValue || regulation.status === filters.status;

    const matchesInstrument =
      filters.instrumentType === allFilterValue ||
      regulation.instrumentType === filters.instrumentType;

    return (
      matchesQuery && matchesRegion && matchesStatus && matchesInstrument
    );
  });
}

export function getUniqueSortedValues<T extends string>(values: T[]) {
  return Array.from(new Set(values)).sort((first, second) =>
    first.localeCompare(second),
  );
}

export function getStatusTone(status: RegulationStatus) {
  switch (status) {
    case "in_force":
      return "border-emerald-400/40 bg-emerald-400/10 text-emerald-200";
    case "enacted":
      return "border-sky-400/40 bg-sky-400/10 text-sky-200";
    case "proposed":
    case "draft":
      return "border-amber-400/40 bg-amber-400/10 text-amber-200";
    case "repealed":
      return "border-rose-400/40 bg-rose-400/10 text-rose-200";
    case "unknown":
      return "border-zinc-400/40 bg-zinc-400/10 text-zinc-200";
  }
}
