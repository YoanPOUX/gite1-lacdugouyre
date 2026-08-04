import { gite } from "@/lib/gite-data";

export function FeatureCards() {
  return (
    <div className="grid grid-cols-1 gap-px border border-walnut/15 bg-walnut/15 sm:grid-cols-2">
      {gite.highlights.map((highlight) => (
        <div key={highlight.title} className="bg-paper p-8">
          <h3 className="font-display text-xl text-ink">{highlight.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-walnut/85">{highlight.description}</p>
        </div>
      ))}
    </div>
  );
}
