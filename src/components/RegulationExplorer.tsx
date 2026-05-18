"use client";

import { Globe2, Scale, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import type {
  AIRegulation,
  InstrumentType,
  RegulationStatus,
} from "@/data/regulations";
import { regulations } from "@/data/regulations";
import { GlobeMap } from "@/components/GlobeMap";
import { RegulationFilters } from "@/components/RegulationFilters";
import { RegulationList } from "@/components/RegulationList";
import { RegulationPopup } from "@/components/RegulationPopup";
import { SearchPanel } from "@/components/SearchPanel";
import {
  allFilterValue,
  filterRegulations,
  getUniqueSortedValues,
  type FilterState,
} from "@/lib/regulation-utils";

const initialFilters: FilterState = {
  query: "",
  region: allFilterValue,
  status: allFilterValue,
  instrumentType: allFilterValue,
};

export function RegulationExplorer() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [selectedRegulation, setSelectedRegulation] =
    useState<AIRegulation | null>(regulations[0] ?? null);

  const filteredRegulations = useMemo(
    () => filterRegulations(regulations, filters),
    [filters],
  );

  const regions = useMemo(
    () => getUniqueSortedValues(regulations.map((regulation) => regulation.region)),
    [],
  );

  const statuses = useMemo(
    () =>
      getUniqueSortedValues(
        regulations.map((regulation) => regulation.status),
      ) as RegulationStatus[],
    [],
  );

  const instrumentTypes = useMemo(
    () =>
      getUniqueSortedValues(
        regulations.map((regulation) => regulation.instrumentType),
      ) as InstrumentType[],
    [],
  );

  const visibleSelectedRegulation =
    selectedRegulation &&
    filteredRegulations.some(
      (regulation) => regulation.id === selectedRegulation.id,
    )
      ? selectedRegulation
      : null;


  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedRegulation(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const inForceCount = regulations.filter(
    (regulation) => regulation.status === "in_force",
  ).length;

  return (
    <main className="min-h-screen bg-[#070b12] text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[1560px] flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="grid gap-5 border-b border-white/10 pb-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.08] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-cyan-100">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
              Verified seed sample - not comprehensive
            </div>
            <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-5xl">
              AI Regulation World Map
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore binding and emerging AI governance instruments across
              jurisdictions.
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-2 text-sm sm:min-w-[420px]">
            <Metric
              label="Records"
              value={regulations.length.toString()}
              icon={<Globe2 aria-hidden="true" className="h-4 w-4" />}
            />
            <Metric
              label="In force"
              value={inForceCount.toString()}
              icon={<Scale aria-hidden="true" className="h-4 w-4" />}
            />
            <Metric
              label="Sources"
              value="Official"
              icon={<ShieldCheck aria-hidden="true" className="h-4 w-4" />}
            />
          </dl>
        </header>

        <div className="grid flex-1 gap-5 py-5 xl:grid-cols-[minmax(0,1fr)_430px]">
          <section
            aria-label="Interactive regulation globe"
            className="relative min-h-[560px] overflow-hidden rounded-lg border border-white/10 bg-[#0a101a] shadow-2xl shadow-black/40 xl:min-h-0"
          >
            <GlobeMap
              regulations={filteredRegulations}
              selectedRegulation={visibleSelectedRegulation}
              onSelectRegulation={setSelectedRegulation}
            />

            {visibleSelectedRegulation ? (
              <div className="absolute inset-x-3 bottom-3 z-10 sm:inset-x-auto sm:left-4 sm:w-[min(520px,calc(100%-2rem))]">
                <RegulationPopup
                  regulation={visibleSelectedRegulation}
                  onClose={() => setSelectedRegulation(null)}
                />
              </div>
            ) : null}
          </section>

          <aside
            aria-label="Regulation search and results"
            className="flex min-h-[520px] flex-col gap-5 rounded-lg border border-white/10 bg-white/[0.045] p-4 shadow-2xl shadow-black/25 backdrop-blur lg:p-5 xl:max-h-[calc(100vh-9rem)]"
          >
            <SearchPanel
              query={filters.query}
              onQueryChange={(query) => setFilters({ ...filters, query })}
            />
            <div className="border-t border-white/10 pt-5">
              <RegulationFilters
                filters={filters}
                regions={regions}
                statuses={statuses}
                instrumentTypes={instrumentTypes}
                onChange={setFilters}
              />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto border-t border-white/10 pt-5 pr-1">
              <RegulationList
                regulations={filteredRegulations}
                selectedId={visibleSelectedRegulation?.id}
                onSelect={setSelectedRegulation}
              />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

type MetricProps = {
  label: string;
  value: string;
  icon: ReactNode;
};

function Metric({ label, value, icon }: MetricProps) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.045] p-3">
      <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
        <span className="text-cyan-200">{icon}</span>
        {label}
      </dt>
      <dd className="mt-2 text-lg font-semibold text-white">{value}</dd>
    </div>
  );
}
