import type { Metadata } from "next";
import { gite } from "@/lib/gite-data";
import { Container } from "@/components/ui/Container";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: `Arrivée, animaux, parking, annulation : toutes les réponses avant de réserver ${gite.name}.`,
};

function FaqJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: gite.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function FaqPage() {
  return (
    <Container className="py-20">
      <FaqJsonLd />
      <p className="label-mono text-water">Avant de réserver</p>
      <h1 className="mt-3 text-4xl text-ink md:text-5xl">Questions fréquentes</h1>
      <p className="mt-4 max-w-2xl text-walnut/85">
        Les réponses aux questions les plus courantes avant de réserver. Une question sans réponse ici ?
        Contactez-nous directement.
      </p>

      <div className="mt-10">
        <FaqAccordion items={gite.faq} />
      </div>
    </Container>
  );
}
