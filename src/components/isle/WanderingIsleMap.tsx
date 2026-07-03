import { MapMarker } from "./MapMarker";
import { locations } from "./locations";

export function WanderingIsleMap() {
  return (
    <div className="relative w-full max-w-6xl">
      <img
        src="/images/wandering-isle-map.png"
        alt="The Wandering Isle Map"
        className="w-full rounded-2xl border border-amber-900/60 shadow-2xl"
      />

      {locations.map((location) => (
        <MapMarker key={location.id} {...location} />
      ))}
    </div>
  );
}