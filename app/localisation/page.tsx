import type { Metadata } from "next";
import { gite } from "@/lib/gite-data";
import { Container } from "@/components/ui/Container";
import { ContourDivider } from "@/components/ui/ContourDivider";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: `Que faire à ${gite.location.city} et autour du Lac du Gouyre`,
  description:
    "Lac du Gouyre, Châteaux de Bruniquel, Gorges de l'Aveyron : découvrez les activités et sites naturels autour du gîte, en Tarn-et-Garonne.",
};

const spots = [
  {
    marker: "A",
    theme: "Nature",
    title: "Lac du Gouyre",
    description:
      "Baignade, pêche et balades au bord de l'eau. Le point de départ idéal pour une après-midi au calme, à quelques minutes du gîte.",
    distance: "15 min à pied",
  },
  {
    marker: "B",
    theme: "Patrimoine",
    title: "Châteaux de Bruniquel",
    description:
      "Deux châteaux médiévaux surplombant la vallée de l'Aveyron, parmi les sites les plus visités du Tarn-et-Garonne.",
    distance: "< 4 km",
  },
  {
    marker: "C",
    theme: "Nature & sport",
    title: "Gorges de l'Aveyron",
    description:
      "Randonnée, canoë et panoramas spectaculaires sur l'un des sites naturels emblématiques de la région.",
    distance: "[Distance à confirmer]",
  },
];

export default function LocalisationPage() {
  return (
    <Container className="py-20">
      <p className="label-mono text-water">Carte des environs</p>
      <h1 className="mt-3 text-4xl text-ink md:text-5xl">Aux alentours du gîte</h1>
      <p className="mt-4 max-w-2xl text-walnut/85">
        {gite.name} se situe à {gite.location.city}, en {gite.location.department}, un territoire du Quercy
        entre eau, patrimoine médiéval et grands espaces naturels. Que vous cherchiez la baignade, la
        randonnée ou une visite culturelle, la région offre de quoi remplir chaque journée de votre séjour
        sans avoir à s&apos;éloigner longtemps.
      </p>
      <p className="mt-4 max-w-2xl text-walnut/85">
        Le Tarn-et-Garonne reste l&apos;un des départements les plus préservés d&apos;Occitanie : loin de
        l&apos;affluence des sites les plus connus du Sud-Ouest, on y trouve un rythme plus lent, propice à
        la déconnexion.
      </p>

      <div className="mt-14 grid grid-cols-1 divide-y divide-walnut/15 border border-walnut/15 md:grid-cols-3 md:divide-x md:divide-y-0">
        {spots.map((spot) => (
          <div key={spot.title} className="bg-paper p-6">
            <div className="flex items-center gap-3">
              <span className="label-mono flex h-7 w-7 shrink-0 items-center justify-center border border-gold text-gold">
                {spot.marker}
              </span>
              <p className="label-mono text-walnut/50">{spot.theme}</p>
            </div>
            <h2 className="mt-3 font-display text-xl text-ink">{spot.title}</h2>
            <p className="mt-2 text-sm text-walnut/85">{spot.description}</p>
            <p className="label-mono mt-4 text-gold">{spot.distance}</p>
          </div>
        ))}
      </div>

      <ContourDivider />

      <div className="mt-14">
        <p className="label-mono text-water">Autour de la table</p>
        <h2 className="mt-3 text-2xl text-ink">Restaurants recommandés</h2>
        <p className="mt-4 max-w-2xl text-walnut/85">
          [Sélection de restaurants à proximité à confirmer avec le propriétaire — aucune adresse n&apos;a
          été vérifiée dans l&apos;audit source.]
        </p>
      </div>

      <div className="mt-14 border border-walnut/15 bg-paper p-8">
        <p className="label-mono text-water">Nous situer</p>
        <p className="mt-3 text-walnut/85">
          {gite.location.streetAddress}, {gite.location.postalCode} {gite.location.city}
        </p>
        <p className="label-mono mt-2 text-walnut/50">{gite.location.plusCode}</p>
        <a
          href={gite.location.googleMapsUrl}
          className="label-mono mt-4 inline-flex items-center gap-2 text-water hover:text-gold"
        >
          Voir sur Google Maps <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="mt-20">
        <CTASection />
      </div>
    </Container>
  );
}
