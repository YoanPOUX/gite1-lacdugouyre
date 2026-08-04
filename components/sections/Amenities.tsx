import { gite } from "@/lib/gite-data";

export function Amenities() {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
      {gite.amenities.map((amenity) => (
        <div key={amenity.label} className="flex items-baseline gap-3 border-b border-walnut/10 py-2">
          <span className="label-mono text-gold">·</span>
          <span className="text-sm text-walnut/90">{amenity.label}</span>
        </div>
      ))}
    </div>
  );
}
