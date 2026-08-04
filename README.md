# Gite au Lac du Gouyre — site web

Site vitrine Next.js (App Router) + TypeScript + Tailwind CSS, généré pour
la création du premier site propre de Gite au Lac du Gouyre
(Puygaillard-de-Quercy, Tarn-et-Garonne). Basé sur `audit-gite-au-lac-du-gouyre.md`
et `proposition-commerciale.md` dans le dossier client.

## Installation

```bash
npm install
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

## Structure

```
app/                  pages (accueil, /gite, /localisation, /contact, /faq, /mentions-legales)
components/layout/    Header, Footer
components/sections/  blocs réutilisables (Hero, Gallery, FaqAccordion, ContactForm...)
components/ui/        Button, Card, Container
lib/gite-data.ts       toutes les infos du gîte — à modifier ici, pas dans le JSX
public/images/         photos (actuellement des placeholders SVG)
```

## Pourquoi autant de placeholders

L'audit digital source (`Gite 1 LacDuGouyre/audit-gite-au-lac-du-gouyre.md`)
précise explicitement que plusieurs informations n'ont pas pu être vérifiées
depuis les sources publiques (prix par nuit, capacité d'accueil exacte,
adresse précise, coordonnées de contact...). Conformément au garde-fou du
skill `site-gite` ("ne jamais inventer de coordonnées, tarifs ou avis
clients"), ce site utilise des placeholders explicites plutôt que des
valeurs inventées. Tout est centralisé dans `lib/gite-data.ts`.

## Checklist avant mise en production

**Contenu à confirmer avec le propriétaire (`lib/gite-data.ts`)**
- [x] Adresse complète, code postal, lien Google Maps
- [x] Téléphone
- [x] Horaires d'arrivée/départ, équipements réels
- [ ] Email de contact
- [ ] Capacité d'accueil (nombre de personnes, chambres, surface)
- [ ] Tarif par nuit / gamme de prix
- [ ] Politique animaux
- [ ] Informations parking
- [ ] Linge de lit / serviettes fournis ou non, ménage inclus ou non
- [ ] Conditions d'annulation
- [ ] SIRET et hébergeur du site (page mentions légales)
- [ ] Liens réels vers les fiches Booking et Google Business

**Photos**
- [ ] Remplacer les 7 images placeholder dans `public/images/` (hero +
  galerie) par de vraies photos du gîte — les ~45 photos identifiées sur la
  fiche partenaire de l'office de tourisme peuvent servir de base, sous
  réserve de vérifier les droits d'usage.
- [ ] Ajouter une image Open Graph réelle (`public/images/hero.svg` sert de
  placeholder pour `og:image`).

**Technique**
- [ ] Remplacer `siteUrl` dans `lib/gite-data.ts` par le vrai nom de domaine
  une fois réservé.
- [ ] Connecter le formulaire de contact (`components/sections/ContactForm.tsx`)
  à un vrai service d'envoi d'email — actuellement, il affiche juste un
  message de confirmation sans rien envoyer.
- [ ] Vérifier le rendu sur mobile (menu, formulaire, galerie).
- [ ] Lancer un audit Lighthouse (objectifs : Performance > 90, SEO > 95,
  Accessibilité > 95).
- [ ] Déployer sur Vercel (ou équivalent) sans étape supplémentaire requise.

## Style — "Carnet de terrain du Gouyre"

Identité éditoriale sur mesure (produite avec les skills `frontend-design` et
`ui-ux-pro-max`), pensée pour éviter le template hôtelier générique
vert-forêt/crème/terracotta. Le site est traité comme un carnet de relevé de
terrain sur la vallée du Gouyre :

- **Couleurs** — `ink` #142B29 (encre, dominante sombre), `stone` #DEDBC9
  (calcaire du Causse, fond de page), `paper` #F8F6EF (cartes), `water`
  #3F6D66 (teal eau, liens/dividers), `walnut` #4A382A (texte), `gold`
  #C79A3E (accent unique — CTA, notes, données).
- **Typographie** — Piazzolla (display serif éditorial), Archivo (texte
  courant), Space Mono (labels, coordonnées, distances, données — la
  texture "carnet de terrain").
- **Signature** — [ContourDivider](components/ui/ContourDivider.tsx) (ligne
  de niveau topographique entre les sections) et le tampon "Relevé de
  terrain" en hero, qui affiche la vraie adresse et le Plus Code du gîte.
  Les points d'intérêt de `/localisation` sont présentés comme des repères
  de carte (A/B/C) plutôt que des cartes génériques.
- **Formes** — angles nets, bordures fines, pas de coins très arrondis ni de
  boutons pilule : esprit feuille de relevé plutôt que gabarit hôtelier.

Pour revenir à la palette "nature" par défaut du skill `site-gite` ou
explorer d'autres directions, voir
`.claude/skills/site-gite/references/design.md`.
