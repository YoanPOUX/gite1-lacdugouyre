import type { Metadata } from "next";
import { gite } from "@/lib/gite-data";
import { Container } from "@/components/ui/Container";
import { ContourDivider } from "@/components/ui/ContourDivider";
import { GalleryFull } from "@/components/sections/Gallery";
import { Amenities } from "@/components/sections/Amenities";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Le logement",
  description: `Découvrez ${gite.name}, ${gite.type.toLowerCase()} à ${gite.location.city} : capacité, équipements, galerie photo complète.`,
};

const stayFaq = [
  { question: "À quelle heure puis-je arriver et partir ?", answer: "Enregistrement de 16h00 à 23h59. Départ de 07h00 à 11h00." },
  { question: "Le linge de lit et les serviettes sont-ils fournis ?", answer: "[Informations literie/linge à confirmer — un sèche-cheveux est en revanche fourni dans la salle de bains]" },
  { question: "Le ménage est-il inclus ?", answer: "[Informations ménage à confirmer]" },
  { question: "Les animaux sont-ils acceptés ?", answer: "[Politique animaux à confirmer]" },
  { question: "Où puis-je me garer ?", answer: "[Informations parking à confirmer]" },
];

const stats = [
  { label: "Voyageurs", value: gite.capacity.guests },
  { label: "Chambres", value: gite.capacity.bedrooms },
  { label: "Salles de bain", value: gite.capacity.bathrooms },
  { label: "Surface", value: gite.capacity.surface },
];

export default function GitePage() {
  return (
    <Container className="py-20">
      <p className="label-mono text-water">Le logement</p>
      <h1 className="mt-3 text-4xl text-ink md:text-5xl">Le gîte</h1>
      <p className="mt-4 max-w-2xl text-walnut/85">
        Un gîte indépendant pensé pour un séjour au calme, entre lac et collines du Quercy. Salle de bains
        avec douche à l&apos;italienne et toilettes séparées, salon, patio, coin repas extérieur — la
        capacité d&apos;accueil précise et le nombre de chambres seront confirmés avant la mise en ligne.
      </p>

      <div className="mt-10 grid grid-cols-2 divide-x divide-y divide-walnut/15 border border-walnut/15 sm:grid-cols-4 sm:divide-y-0">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-paper p-5 text-center">
            <p className="label-mono text-walnut/50">{stat.label}</p>
            <p className="mt-2 font-mono text-lg text-ink">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <p className="label-mono text-water">Galerie</p>
        <h2 className="mt-3 text-2xl text-ink">Photos du gîte</h2>
        <div className="mt-8">
          <GalleryFull />
        </div>
      </div>

      <ContourDivider />

      <div className="mt-16">
        <p className="label-mono text-water">Sur place</p>
        <h2 className="mt-3 text-2xl text-ink">Équipements</h2>
        <div className="mt-8">
          <Amenities />
        </div>
      </div>

      <div className="mt-20">
        <p className="label-mono text-water">Pratique</p>
        <h2 className="mt-3 text-2xl text-ink">Questions sur le séjour</h2>
        <div className="mt-8">
          <FaqAccordion items={stayFaq} />
        </div>
      </div>

      <div className="mt-20">
        <CTASection />
      </div>
    </Container>
  );
}
