import { gite } from "@/lib/gite-data";
import { Container } from "@/components/ui/Container";
import { ContourDivider } from "@/components/ui/ContourDivider";
import { Hero } from "@/components/sections/Hero";
import { GalleryPreview } from "@/components/sections/Gallery";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { Amenities } from "@/components/sections/Amenities";
import { LocalExperienceTeaser } from "@/components/sections/LocalExperienceTeaser";
import { RatingBanner } from "@/components/sections/RatingBanner";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ContourDivider tone="gold" />

      <Container className="py-20">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="label-mono text-water">Le lieu</p>
            <h2 className="mt-3 text-3xl text-ink md:text-4xl">Un refuge au bord du Lac du Gouyre</h2>
            <p className="mt-4 text-walnut/85">
              {gite.name} vous accueille dans un cadre naturel préservé du Quercy, à quelques minutes du Lac
              du Gouyre, des Châteaux de Bruniquel et des Gorges de l&apos;Aveyron. Un gîte indépendant pensé
              pour se ressourcer, loin de l&apos;agitation touristique classique.
            </p>
          </div>
          <GalleryPreview />
        </div>
      </Container>

      <ContourDivider />

      <Container className="py-20">
        <p className="label-mono text-water">Pourquoi ici</p>
        <h2 className="mt-3 text-3xl text-ink md:text-4xl">Ce qui distingue {gite.name}</h2>
        <div className="mt-10">
          <FeatureCards />
        </div>
      </Container>

      <Container className="py-20">
        <p className="label-mono text-water">Sur place</p>
        <h2 className="mt-3 text-3xl text-ink md:text-4xl">Équipements</h2>
        <div className="mt-10">
          <Amenities />
        </div>
      </Container>

      <ContourDivider />

      <Container className="py-20">
        <p className="label-mono text-water">Le territoire</p>
        <h2 className="mt-3 text-3xl text-ink md:text-4xl">À faire aux alentours</h2>
        <div className="mt-10">
          <LocalExperienceTeaser />
        </div>
      </Container>

      <Container className="py-20">
        <p className="label-mono text-water">Réputation</p>
        <h2 className="mt-3 text-3xl text-ink md:text-4xl">Une réputation déjà installée</h2>
        <div className="mt-10">
          <RatingBanner />
        </div>
      </Container>

      <Container className="py-20">
        <CTASection />
      </Container>
    </>
  );
}
