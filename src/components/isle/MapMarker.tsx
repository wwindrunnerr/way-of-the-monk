type MapMarkerProps = {
  id: number;
  name: string;
  subtitle: string;
  x: string;
  y: string;
};

export function MapMarker({ id, name, subtitle, x, y }: MapMarkerProps) {
  return (
    <button
      className="group absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: x, top: y }}
      aria-label={name}
    >
      <span className="map-marker-pulse flex h-6 w-6 items-center justify-center rounded-full bg-amber-300 text-xs font-bold text-stone-950 shadow-lg ring-4 ring-amber-300/30 transition duration-300 group-hover:scale-125 group-hover:bg-emerald-300">
        {id}
      </span>

      <span className="pointer-events-none absolute left-1/2 top-9 hidden w-60 -translate-x-1/2 rounded-xl border border-amber-700/50 bg-stone-950/95 p-4 text-left shadow-xl group-hover:block">
        <span className="block text-sm font-semibold text-amber-200">
          {name}
        </span>

        <span className="mt-1 block text-xs text-stone-400">
          {subtitle}
        </span>
      </span>
    </button>
  );
}