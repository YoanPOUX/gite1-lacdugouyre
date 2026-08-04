import type { Metadata } from "next";
import { gite } from "@/lib/gite-data";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <Container className="py-20">
      <h1 className="text-4xl text-ink">Mentions légales</h1>

      <div className="mt-10 space-y-8 text-sm text-walnut/85">
        <section className="border-t border-walnut/15 pt-6">
          <p className="label-mono text-water">Éditeur du site</p>
          <p className="mt-3">
            {gite.name}
            <br />
            {gite.location.streetAddress}, {gite.location.postalCode} {gite.location.city}
            <br />
            SIRET : {gite.legal.siret}
            <br />
            Téléphone : {gite.contact.phone}
            <br />
            Email : {gite.contact.email}
          </p>
        </section>

        <section className="border-t border-walnut/15 pt-6">
          <p className="label-mono text-water">Hébergement</p>
          <p className="mt-3">{gite.legal.host}</p>
        </section>

        <section className="border-t border-walnut/15 pt-6">
          <p className="label-mono text-water">Données personnelles</p>
          <p className="mt-3">
            Les informations recueillies via le formulaire de contact de ce site sont utilisées uniquement
            pour répondre à votre demande et ne sont transmises à aucun tiers. Conformément au Règlement
            Général sur la Protection des Données (RGPD), vous disposez d&apos;un droit d&apos;accès, de
            rectification et de suppression de vos données, à exercer auprès de {gite.contact.email}.
          </p>
        </section>

        <section className="border-t border-walnut/15 pt-6">
          <p className="label-mono text-water">Cookies</p>
          <p className="mt-3">
            Ce site n&apos;utilise pas de cookies de suivi publicitaire. [À compléter si un outil de
            mesure d&apos;audience est ajouté avant mise en production.]
          </p>
        </section>
      </div>
    </Container>
  );
}
