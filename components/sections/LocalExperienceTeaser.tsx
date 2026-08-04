import Link from "next/link";
import { gite } from "@/lib/gite-data";

const markers = ["A", "B", "C"];

export function LocalExperienceTeaser() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {gite.localExperience.map((item, i) => (
          <div key={item.title} className="flex gap-4">
            <span className="label-mono flex h-8 w-8 shrink-0 items-center justify-center border border-gold text-gold">
              {markers[i]}
            </span>
            <div>
              <h3 className="font-display text-xl text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-walnut/85">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Link href="/localisation" className="label-mono mt-8 inline-flex items-center gap-2 text-water hover:text-gold">
        Voir la carte des environs <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
