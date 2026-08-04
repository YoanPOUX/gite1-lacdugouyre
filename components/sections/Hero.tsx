import Image from "next/image";
import { gite } from "@/lib/gite-data";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[620px] w-full overflow-hidden bg-ink">
      <Image
        src="/images/hero.svg"
        alt={`Vue du ${gite.name} à ${gite.location.city}`}
        fill
        priority
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />

      {/* Tampon de relevé de terrain — l'élément signature du site */}
      <div className="absolute right-6 top-24 hidden max-w-[220px] rotate-2 border border-gold/50 bg-ink/70 p-4 backdrop-blur-sm md:right-16 md:block">
        <p className="label-mono text-gold">Relevé de terrain</p>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-paper/80">
          {gite.location.streetAddress}
          <br />
          {gite.location.postalCode} {gite.location.city}
          <br />
          {gite.location.plusCode}
        </p>
      </div>

      <div className="relative z-10 flex h-full flex-col items-start justify-end gap-6 px-6 pb-20 md:px-16">
        <p className="label-mono text-water">
          {gite.location.city} · {gite.location.department}
        </p>
        <h1 className="max-w-2xl text-5xl leading-[1.05] text-paper md:text-7xl">
          Un gîte au bord de l&apos;eau,
          <br />
          <span className="italic text-gold">au pied des causses</span> du Quercy
        </h1>
        <p className="max-w-lg text-lg text-paper/80">{gite.tagline}</p>
        <Button href="/contact">Voir les disponibilités</Button>
      </div>
    </section>
  );
}
