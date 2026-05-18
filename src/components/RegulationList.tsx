"use client";

import { AlertTriangle, ListFilter, MapPin } from "lucide-react";
import type { AIRegulation } from "@/data/regulations";
import {
  formatDate,
  getStatusTone,
  hasValidCoordinates,
  instrumentTypeLabels,
  statusLabels,
} from "@/lib/regulation-utils";

type RegulationListProps = {
  regulations: AIRegulation[];
  selectedId: string | undefined;
  onSelect: (regulation: AIRegulation) => void;
};

export function RegulationList({
  regulations,
  selectedId,
  onSelect,
}: RegulationListProps) {
  return (
    <section aria-labelledby="regulation-list-heading" className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ListFilter aria-hidden="true" className="h-4 w-4 text-cyan-200" />
          <h2
            id="regulation-list-heading"
            className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100/80"
          >
            Results
          </h2>
        </div>
        <span className="rounded-full border border-white/10 px-2.5 py-1 text-xs font-medium text-slate-300">
          {regulations.length}
        </span>
      </div>

      {regulations.length > 0 ? (
        <ul className="space-y-2" aria-label="Filtered regulations">
          {regulations.map((regulation) => {
            const isSelected = regulation.id === selectedId;
            const hasCoordinates = hasValidCoordinates(regulation);

            return (
              <li key={regulation.id}>
                <button
                  type="button"
                  onClick={() => onSelect(regulation)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-lg border p-3 text-left transition focus:outline-none focus:ring-2 focus:ring-cyan-300/70 ${
                    isSelected
                      ? "border-cyan-300/60 bg-cyan-300/10 shadow-lg shadow-cyan-950/30"
                      : "border-white/10 bg-white/[0.045] hover:border-white/20 hover:bg-white/[0.07]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">
                        {regulation.country}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-300">
                        {regulation.regulationName}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium ${getStatusTone(
                        regulation.status,
                      )}`}
                    >
                      {statusLabels[regulation.status]}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                    <span>{instrumentTypeLabels[regulation.instrumentType]}</span>
                    <span>{formatDate(regulation.dateAdopted)}</span>
                    <span className="inline-flex items-center gap-1">
                      {hasCoordinates ? (
                        <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                      ) : (
                        <AlertTriangle
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-amber-300"
                        />
                      )}
                      {hasCoordinates ? "Mapped" : "Coordinates missing"}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="rounded-lg border border-dashed border-white/[0.14] bg-white/[0.035] p-5 text-sm leading-6 text-slate-400">
          No regulation records match the current filters.
        </div>
      )}
    </section>
  );
}
