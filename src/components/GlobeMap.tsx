"use client";

import dynamic from "next/dynamic";
import type { ComponentType, MutableRefObject } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { GlobeMethods, GlobeProps } from "react-globe.gl";
import type { AIRegulation } from "@/data/regulations";
import {
  hasValidCoordinates,
  instrumentTypeLabels,
  statusLabels,
} from "@/lib/regulation-utils";

const earthTextureUrl =
  "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg";
const earthBumpMapUrl =
  "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png";

const Globe = dynamic<GlobeProps>(() => import("react-globe.gl"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full min-h-[420px] place-items-center text-sm text-slate-400">
      Loading globe
    </div>
  ),
}) as ComponentType<
  GlobeProps & { ref?: MutableRefObject<GlobeMethods | undefined> }
>;

type GlobeMapProps = {
  regulations: AIRegulation[];
  selectedRegulation: AIRegulation | null;
  onSelectRegulation: (regulation: AIRegulation) => void;
};

type Size = {
  width: number;
  height: number;
};

export function GlobeMap({
  regulations,
  selectedRegulation,
  onSelectRegulation,
}: GlobeMapProps) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<Size>({ width: 900, height: 620 });

  const mappedRegulations = useMemo(
    () => regulations.filter(hasValidCoordinates),
    [regulations],
  );

  const selectedIsMapped =
    selectedRegulation !== null && hasValidCoordinates(selectedRegulation);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.max(320, Math.round(entry.contentRect.width));
      const nextHeight = Math.max(420, Math.round(entry.contentRect.height));
      setSize({ width: nextWidth, height: nextHeight });
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controls = globeRef.current?.controls();

    if (!controls) {
      return;
    }

    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = true;
    controls.minDistance = 135;
    controls.maxDistance = 520;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.22;
  }, []);

  useEffect(() => {
    if (!selectedIsMapped || !selectedRegulation) {
      return;
    }

    globeRef.current?.pointOfView(
      {
        lat: selectedRegulation.latitude,
        lng: selectedRegulation.longitude,
        altitude: 1.55,
      },
      1100,
    );
  }, [selectedIsMapped, selectedRegulation]);

  return (
    <div ref={containerRef} className="relative h-full min-h-[420px] w-full">
      <Globe
        ref={globeRef}
        width={size.width}
        height={size.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl={earthTextureUrl}
        bumpImageUrl={earthBumpMapUrl}
        showGraticules
        showAtmosphere
        atmosphereColor="#93c5fd"
        atmosphereAltitude={0.2}
        pointsData={mappedRegulations}
        pointLat={(point) => getRegulation(point).latitude}
        pointLng={(point) => getRegulation(point).longitude}
        pointAltitude={(point) =>
          getRegulation(point).id === selectedRegulation?.id ? 0.09 : 0.045
        }
        pointRadius={(point) =>
          getRegulation(point).id === selectedRegulation?.id ? 0.58 : 0.36
        }
        pointResolution={24}
        pointColor={(point) =>
          getRegulation(point).id === selectedRegulation?.id
            ? "#f59e0b"
            : "#fef3c7"
        }
        pointLabel={(point) => {
          const regulation = getRegulation(point);
          return `${regulation.country}<br />${regulation.regulationName}<br />${statusLabels[regulation.status]} - ${instrumentTypeLabels[regulation.instrumentType]}`;
        }}
        onPointClick={(point) => onSelectRegulation(getRegulation(point))}
        ringsData={
          selectedIsMapped && selectedRegulation ? [selectedRegulation] : []
        }
        ringLat={(point) => getRegulation(point).latitude}
        ringLng={(point) => getRegulation(point).longitude}
        ringAltitude={0.02}
        ringColor={() => (time: number) =>
          `rgba(251, 191, 36, ${Math.max(0, 1 - time)})`}
        ringMaxRadius={4.5}
        ringPropagationSpeed={1.25}
        ringRepeatPeriod={1400}
        labelsData={mappedRegulations}
        labelLat={(point) => getRegulation(point).latitude}
        labelLng={(point) => getRegulation(point).longitude}
        labelText={(point) => getRegulation(point).isoCode}
        labelSize={0.55}
        labelAltitude={0.07}
        labelDotRadius={0}
        labelColor={() => "rgba(255, 251, 235, 0.92)"}
        labelResolution={2}
        onLabelClick={(point) => onSelectRegulation(getRegulation(point))}
        animateIn
      />

      <div className="pointer-events-none absolute left-4 top-4 rounded-md border border-white/10 bg-slate-950/75 px-3 py-2 text-xs text-slate-300 backdrop-blur">
        <span className="font-semibold text-cyan-100">
          {mappedRegulations.length}
        </span>{" "}
        mapped records
      </div>
    </div>
  );
}

function getRegulation(point: object) {
  return point as AIRegulation;
}
