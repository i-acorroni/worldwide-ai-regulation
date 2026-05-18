"use client";

import { ExternalLink, X } from "lucide-react";
import type { ReactNode } from "react";
import type { AIRegulation } from "@/data/regulations";
import {
  formatDate,
  getStatusTone,
  instrumentTypeLabels,
  isValidHttpUrl,
  sourceTypeLabels,
  statusLabels,
} from "@/lib/regulation-utils";

type RegulationPopupProps = {
  regulation: AIRegulation;
  onClose: () => void;
};

export function RegulationPopup({
  regulation,
  onClose,
}: RegulationPopupProps) {
  const canOpenOriginal = isValidHttpUrl(regulation.originalUrl);
  const canOpenSource = isValidHttpUrl(regulation.sourceUrl);

  return (
    <article
      aria-label={`${regulation.country} regulation details`}
      className="w-full rounded-lg border border-white/[0.12] bg-slate-950/95 p-4 text-slate-100 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium text-cyan-200">
              {regulation.country}
            </p>
            <span
              className={`rounded-full border px-2 py-0.5 text-xs font-medium ${getStatusTone(
                regulation.status,
              )}`}
            >
              {statusLabels[regulation.status]}
            </span>
          </div>
          <h2 className="mt-2 text-lg font-semibold leading-6 text-white sm:text-xl">
            {regulation.regulationName}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-white/10 text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300/70"
          aria-label="Close regulation details"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-300">
        {regulation.overview}
      </p>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <Detail label="Instrument">
          {instrumentTypeLabels[regulation.instrumentType]}
        </Detail>
        <Detail label="ISO code">{regulation.isoCode}</Detail>
        <Detail label="Date adopted">
          {formatDate(regulation.dateAdopted)}
        </Detail>
        <Detail label="Date in force">
          {formatDate(regulation.dateInForce)}
        </Detail>
        <Detail label="Last verified">
          {formatDate(regulation.lastVerified)}
        </Detail>
        <Detail label="Source type">
          {sourceTypeLabels[regulation.sourceType]}
        </Detail>
      </dl>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {canOpenOriginal ? (
          <a
            href={regulation.originalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-cyan-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100"
          >
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            Open original regulation
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex h-10 items-center justify-center rounded-md border border-white/10 px-4 text-sm font-medium text-slate-500"
          >
            Original regulation URL unavailable
          </span>
        )}

        {canOpenSource ? (
          <a
            href={regulation.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-white/[0.12] px-4 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-300/70"
          >
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            Supporting source
          </a>
        ) : null}
      </div>
    </article>
  );
}

type DetailProps = {
  label: string;
  children: ReactNode;
};

function Detail({ label, children }: DetailProps) {
  return (
    <div className="rounded-md border border-white/[0.08] bg-white/[0.04] p-3">
      <dt className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
        {label}
      </dt>
      <dd className="mt-1 text-slate-200">{children}</dd>
    </div>
  );
}
