"use client";

import { Filter } from "lucide-react";
import type { ReactNode } from "react";
import type { InstrumentType, RegulationStatus } from "@/data/regulations";
import {
  allFilterValue,
  instrumentTypeLabels,
  statusLabels,
  type FilterState,
} from "@/lib/regulation-utils";

type RegulationFiltersProps = {
  filters: FilterState;
  regions: string[];
  statuses: RegulationStatus[];
  instrumentTypes: InstrumentType[];
  onChange: (filters: FilterState) => void;
};

export function RegulationFilters({
  filters,
  regions,
  statuses,
  instrumentTypes,
  onChange,
}: RegulationFiltersProps) {
  return (
    <section aria-labelledby="filters-heading" className="space-y-4">
      <div className="flex items-center gap-2">
        <Filter aria-hidden="true" className="h-4 w-4 text-cyan-200" />
        <h2
          id="filters-heading"
          className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100/80"
        >
          Filters
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
        <SelectField
          label="Region"
          value={filters.region}
          onChange={(region) => onChange({ ...filters, region })}
        >
          <option value={allFilterValue}>All regions</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </SelectField>

        <SelectField
          label="Status"
          value={filters.status}
          onChange={(status) =>
            onChange({
              ...filters,
              status: status as FilterState["status"],
            })
          }
        >
          <option value={allFilterValue}>All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </SelectField>

        <SelectField
          label="Instrument"
          value={filters.instrumentType}
          onChange={(instrumentType) =>
            onChange({
              ...filters,
              instrumentType: instrumentType as FilterState["instrumentType"],
            })
          }
        >
          <option value={allFilterValue}>All instruments</option>
          {instrumentTypes.map((instrumentType) => (
            <option key={instrumentType} value={instrumentType}>
              {instrumentTypeLabels[instrumentType]}
            </option>
          ))}
        </SelectField>
      </div>
    </section>
  );
}

type SelectFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

function SelectField({ label, value, onChange, children }: SelectFieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-md border border-white/10 bg-slate-950 px-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-400/20"
      >
        {children}
      </select>
    </label>
  );
}
