import type { Metadata } from "next";
import { gite } from "@/lib/gite-data";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact et disponibilités",
  description: `Contactez directement ${gite.name} pour vérifier les disponibilités — sans intermédiaire, sans commission.`,
};

export default function ContactPage() {
  return (
    <Container className="py-20">
      <p className="label-mono text-water">Contact direct</p>
      <h1 className="mt-3 text-4xl text-ink md:text-5xl">Contact</h1>
      <p className="mt-4 max-w-2xl text-walnut/85">
        Une question, une envie de séjour ? Contactez-nous directement — c&apos;est la façon la plus rapide
        de vérifier une disponibilité, et cela ne passe par aucune commission de plateforme.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <ContactForm />

        <div>
          <div className="border border-walnut/15 bg-paper p-6">
            <p className="label-mono text-water">Coordonnées</p>
            <p className="mt-3 text-sm text-walnut/85">{gite.contact.phone}</p>
            <p className="text-sm text-walnut/85">{gite.contact.email}</p>
            <p className="mt-3 text-sm text-walnut/85">
              {gite.location.streetAddress}
              <br />
              {gite.location.postalCode} {gite.location.city}, {gite.location.department}
            </p>
            <a
              href={gite.location.googleMapsUrl}
              className="label-mono mt-4 inline-flex items-center gap-2 text-water hover:text-gold"
            >
              Voir sur la carte <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="mt-6 border border-walnut/15 bg-paper p-6">
            <p className="label-mono text-water">Aussi présent sur</p>
            <p className="mt-3 text-sm">
              <a href={gite.reputation.booking.url} className="text-walnut/85 hover:text-gold">
                Booking.com
              </a>
            </p>
            <p className="text-sm">
              <a href={gite.reputation.google.url} className="text-walnut/85 hover:text-gold">
                Google Business
              </a>
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
