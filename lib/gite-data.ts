// Toutes les informations du gîte sont centralisées ici.
// Les valeurs entre crochets [ ] sont des placeholders explicites :
// aucune donnée n'a été inventée pour les champs non vérifiés dans l'audit
// (voir Gite 1 LacDuGouyre/audit-gite-au-lac-du-gouyre.md). La checklist
// avant mise en production (README.md) liste tout ce qui reste à remplacer.

export const gite = {
  name: "Gite au Lac du Gouyre",
  tagline: "Un gîte indépendant au bord du Lac du Gouyre, entre Bruniquel et les Gorges de l'Aveyron",
  type: "Gîte indépendant",
  style: "nature" as const,

  location: {
    city: "Puygaillard-de-Quercy",
    region: "Occitanie",
    department: "Tarn-et-Garonne",
    streetAddress: "690 chemin du Gouyre",
    postalCode: "82800",
    country: "FR",
    // Pas de latitude/longitude décimales confirmées : le Plus Code Google
    // ci-dessous et le lien Maps suffisent pour situer le gîte sans inventer
    // de coordonnées précises.
    plusCode: "2JQC+X3 Puygaillard-de-Quercy",
    latitude: null as number | null,
    longitude: null as number | null,
    googleMapsUrl: "https://maps.app.goo.gl/g7SDYr3k8vRcR5we7",
  },

  contact: {
    phone: "06 21 48 28 29",
    email: "[Email à confirmer]",
  },

  capacity: {
    guests: "[Nombre de personnes à confirmer]",
    bedrooms: "[Nombre de chambres à confirmer]",
    bathrooms: "1",
    surface: "[Surface à confirmer]",
  },

  pricing: {
    priceRange: "[Tarif par nuit à confirmer]",
    note: "Tarifs sur demande — voir conditions de réservation directe.",
  },

  petsAllowed: null as boolean | null, // [Politique animaux à confirmer]

  childFriendly: true,

  // Équipements communiqués par le propriétaire (liste réelle).
  amenities: [
    { label: "Wifi (y compris dans les chambres)", icon: "wifi" },
    { label: "Salon", icon: "sofa" },
    { label: "Patio", icon: "outdoor" },
    { label: "Table à manger", icon: "table" },
    { label: "Coin repas en plein air", icon: "outdoor" },
    { label: "Cuisine équipée (bouilloire, réfrigérateur, vaisselle)", icon: "kitchen" },
    { label: "Lave-linge", icon: "laundry" },
    { label: "Service de repassage", icon: "iron" },
    { label: "TV LCD", icon: "tv" },
    { label: "Lits d'enfants", icon: "crib" },
    { label: "Parquet au sol", icon: "floor" },
    { label: "Sèche-cheveux", icon: "hairdryer" },
  ],

  // Points forts confirmés par l'audit digital du 4 août 2026.
  highlights: [
    {
      title: "Un emplacement rare",
      description:
        "À quelques minutes du Lac du Gouyre, des Châteaux de Bruniquel et des Gorges de l'Aveyron — un accès direct à trois des plus beaux sites naturels et patrimoniaux du Tarn-et-Garonne.",
    },
    {
      title: "Une réputation déjà excellente",
      description:
        "8,1/10 sur Booking et 4,7/5 sur Google (26 avis) : un niveau de satisfaction que peu d'hébergements atteignent.",
    },
    {
      title: "Une présence de confiance depuis 2016",
      description:
        "Accueil de voyageurs dans ce cadre depuis plusieurs années, avec une régularité qui témoigne de la qualité du séjour proposé.",
    },
    {
      title: "Un cadre naturel préservé",
      description:
        "Entre lac et collines du Quercy, un environnement pensé pour se ressourcer, loin de l'agitation touristique classique.",
    },
  ],

  // Score de réputation agrégée — aucune citation d'avis n'est inventée ici,
  // seules les notes moyennes déjà publiques sont reprises (voir audit).
  reputation: {
    booking: { score: "8,1", scale: "10", url: "[Lien fiche Booking à confirmer]" },
    google: { score: "4,7", scale: "5", reviewCount: 26, url: "[Lien fiche Google Business à confirmer]" },
  },

  localExperience: [
    {
      title: "Lac du Gouyre",
      description: "Baignade, pêche et balades au bord de l'eau, à quelques minutes à pied ou en voiture du gîte.",
    },
    {
      title: "Châteaux de Bruniquel",
      description: "Deux châteaux médiévaux surplombant la vallée de l'Aveyron, parmi les plus visités du département.",
    },
    {
      title: "Gorges de l'Aveyron",
      description: "Randonnée, canoë et panoramas sur l'un des sites naturels les plus marquants du Tarn-et-Garonne.",
    },
  ],

  faq: [
    {
      question: "À quelle heure puis-je arriver et partir ?",
      answer: "Enregistrement (check-in) de 16h00 à 23h59. Départ (check-out) de 07h00 à 11h00.",
    },
    {
      question: "Le gîte est-il adapté aux enfants ?",
      answer: "Oui — le gîte est favorable aux enfants et dispose de lits d'enfants.",
    },
    {
      question: "Les animaux sont-ils acceptés ?",
      answer: "[Politique animaux à confirmer]",
    },
    {
      question: "Le parking est-il disponible sur place ?",
      answer: "[Informations parking à confirmer]",
    },
    {
      question: "Quelle est la capacité d'accueil maximale ?",
      answer: "[Capacité d'accueil à confirmer]",
    },
    {
      question: "Le linge de lit et les serviettes sont-ils fournis ?",
      answer: "[Informations literie/linge à confirmer — un sèche-cheveux est en revanche fourni dans la salle de bains]",
    },
    {
      question: "Quelles sont les conditions d'annulation ?",
      answer: "[Conditions d'annulation à confirmer]",
    },
  ],

  legal: {
    siret: "[SIRET à confirmer]",
    host: "[Nom de l'hébergeur du site à confirmer]",
  },

  // À remplacer par le vrai nom de domaine avant mise en production.
  siteUrl: "https://www.gite-au-lac-du-gouyre.fr",
};

export type Gite = typeof gite;
