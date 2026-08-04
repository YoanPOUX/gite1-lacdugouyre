import { gite } from "@/lib/gite-data";

// Aucun avis client n'est cité mot pour mot ici : seules les notes moyennes
// déjà publiques (Booking, Google) sont reprises, conformément à l'audit.
export function RatingBanner() {
  return (
    <div className="grid grid-cols-1 divide-y divide-walnut/15 border border-walnut/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
      <a href={gite.reputation.booking.url} className="group flex items-center justify-between p-8 hover:bg-paper">
        <div>
          <p className="label-mono text-walnut/60">Booking.com</p>
          <p className="mt-2 font-mono text-4xl text-ink">
            {gite.reputation.booking.score}
            <span className="text-lg text-walnut/50">/{gite.reputation.booking.scale}</span>
          </p>
        </div>
        <span className="label-mono text-gold opacity-0 transition-opacity group-hover:opacity-100">→</span>
      </a>

      <a href={gite.reputation.google.url} className="group flex items-center justify-between p-8 hover:bg-paper">
        <div>
          <p className="label-mono text-walnut/60">Google — {gite.reputation.google.reviewCount} avis</p>
          <p className="mt-2 font-mono text-4xl text-ink">
            {gite.reputation.google.score}
            <span className="text-lg text-walnut/50">/{gite.reputation.google.scale}</span>
          </p>
        </div>
        <span className="label-mono text-gold opacity-0 transition-opacity group-hover:opacity-100">→</span>
      </a>
    </div>
  );
}
