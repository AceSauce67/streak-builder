/**
 * Tout le contenu du site est ici. Modifiez ce fichier, pas les composants.
 *
 * Typographie : apostrophe courbe (’) et espace fine insécable (U+202F)
 * avant « ? », « : », « ! » et « ; ».
 *
 * Les champs marqués « À PERSONNALISER » doivent être remplis avant la mise en ligne.
 * Les textes marqués « VIDÉO » reprennent mot pour mot la vidéo de présentation.
 */

export type Engine = "Google" | "IA" | "Google et IA";
export type IconName = "search" | "chat" | "users" | "chart" | "gauge" | "text" | "code" | "sparkles";

export type Offer = {
  /** Prix affiché tel quel, ex. "1 900 € HT". null = case à remplir visible sur la page. */
  price: string | null;
  /** Délai de livraison, ex. "3 semaines". null = case à remplir visible sur la page. */
  delay: string | null;
};

/** Espace fine insécable, à placer avant ? : ! ; */
const NB = " ";

export const site = {
  // À PERSONNALISER : nom de marque, baseline, coordonnées.
  brand: {
    name: "Citable",
    tagline: "Audit SEO et GEO",
    description:
      "Audit SEO et GEO : être trouvé sur Google et cité dans les réponses des IA (ChatGPT, Perplexity, AI Overviews), avec un plan d’action priorisé et des résultats mesurés.",
  },
  contact: {
    email: "contact@exemple.fr", // À PERSONNALISER
    /** Lien de prise de rendez-vous (Calendly, Cal.com…). null = masqué. */
    bookingUrl: null as string | null,
    /** Téléphone au format affiché. null = masqué. */
    phone: null as string | null,
    /** Zone desservie, utilisée dans les données structurées. null = non déclarée. */
    areaServed: null as string | null,
  },
  // À PERSONNALISER : null affiche une case « à préciser » sur la page.
  offer: {
    price: null,
    delay: null,
  } as Offer,

  nav: [
    { label: "Résultats", href: "/#resultats" },
    { label: "L’audit", href: "/#audit" },
    { label: "Méthode", href: "/#methode" },
    { label: "Questions", href: "/#questions" },
  ],

  // VIDÉO : « Être trouvé. Être cité. Sur Google et dans les réponses des IA. »
  hero: {
    titleLines: ["Être trouvé.", "Être cité."],
    lead: "Sur Google et dans les réponses des IA.",
    primary: { label: "Demander mon audit", href: "#contact" },
    secondary: { label: "Voir la méthode", href: "#methode" },
    rings: { seo: 0.82, geo: 0.68 },
  },

  shift: {
    id: "constat",
    label: "Le constat",
    title: "Le SEO seul ne suffit plus.",
    lead: "Les IA répondent à la place des liens. L’audit traite les deux.",
    columns: [
      {
        tone: "seo" as const,
        name: "Recherche classique",
        items: [
          { label: "Ce qu’il montre", value: "Une liste de liens" },
          { label: "Ce qu’il lit", value: "Vos pages indexées" },
          { label: "Ce qui fait gagner", value: "Une bonne position" },
          { label: "Ce qui vous efface", value: "Une page lente ou mal indexée" },
        ],
      },
      {
        tone: "geo" as const,
        name: "ChatGPT, Perplexity, AI Overviews",
        items: [
          { label: "Ce qu’il montre", value: "Une réponse rédigée et sourcée" },
          { label: "Ce qu’il lit", value: "Vos pages, s’il arrive à les lire" },
          { label: "Ce qui fait gagner", value: "Être la source citée" },
          { label: "Ce qui vous efface", value: "Un contenu vague, une entreprise floue" },
        ],
      },
    ],
  },

  // VIDÉO : « Les résultats. Ce que ça va générer. »
  results: {
    id: "resultats",
    label: "Les résultats",
    title: "Ce que ça va générer.",
    items: [
      { icon: "search", title: "Plus visible", text: "En haut de Google et sur la carte." },
      { icon: "chat", title: "Recommandé par les IA", text: "Votre nom dans leurs réponses." },
      { icon: "users", title: "Plus de demandes", text: "Appels, visites, demandes de devis." },
      { icon: "chart", title: "Des preuves chaque mois", text: "Un rapport clair, avant / après." },
    ] satisfies { icon: IconName; title: string; text: string }[],
  },

  /**
   * Ce que l’audit vérifie : on montre les QUESTIONS auxquelles il répond,
   * jamais la façon d’y répondre. La méthode reste dans le rapport.
   */
  coverage: {
    id: "audit",
    label: "L’audit",
    title: "Ce que l’audit vérifie.",
    lead: "Quatre questions décisives. Les réponses sont dans votre rapport.",
    pillars: [
      {
        icon: "gauge",
        title: "Technique et local",
        question: `Google et les IA arrivent-ils vraiment à lire votre site${NB}?`,
        text: "Un seul réglage oublié suffit à vous rendre invisible. Il ne se voit pas à l’œil nu.",
      },
      {
        icon: "text",
        title: "Contenu",
        question: `Vos pages répondent-elles aux questions de vos clients${NB}?`,
        text: "Celles qu’ils tapent sur Google, et celles qu’ils posent à ChatGPT.",
      },
      {
        icon: "code",
        title: "Identité",
        question: `Les moteurs savent-ils qui vous êtes, ce que vous faites et où${NB}?`,
        text: "Si les informations se contredisent d’un site à l’autre, ils recommandent quelqu’un d’autre.",
      },
    ] satisfies { icon: IconName; title: string; question: string; text: string }[],
    citability: {
      icon: "sparkles" as IconName,
      title: "Présence dans les IA",
      question: `Quand on interroge les IA, qui est cité à votre place${NB}?`,
      text: "Nous posons vos questions clés aux principaux moteurs IA. Exemple de résultat :",
      sample: `« Quel cabinet comptable choisir à Lyon${NB}? »`,
      results: [
        { engine: "ChatGPT", cited: false },
        { engine: "Perplexity", cited: true },
        { engine: "AI Overviews", cited: false },
      ],
    },
  },

  deliverables: {
    id: "livrables",
    label: "Les livrables",
    title: "Ce que vous recevez.",
    items: [
      { title: "Le rapport complet", text: "Chaque constat avec sa preuve et son effet sur Google et les IA." },
      { title: "Le plan d’action priorisé", text: "Trié par impact et par effort. Chaque ligne dit qui agit." },
      { title: "Les corrections prêtes à appliquer", text: "Rédigées pour votre site, à transmettre telles quelles à votre développeur." },
      { title: "Vos décisions tranchées", text: "Refonte ou non, pages à créer, ordre des chantiers." },
    ],
  },

  /**
   * Extrait de rapport montré dans « Ce que vous recevez ». Données d’exemple, pas un client réel.
   * Les constats restent généraux et les actions sont masquées : on montre ce que le client reçoit,
   * pas comment corriger.
   */
  reportSample: {
    site: "exemple.fr",
    title: "Plan d’action",
    caption: "Extrait de rapport, site d’exemple. Le détail de chaque action est réservé au client.",
    rows: [
      { priority: 1, finding: "Accès des moteurs IA : bloqué", engine: "IA" },
      { priority: 1, finding: "Identité de l’entreprise : floue", engine: "Google et IA" },
      { priority: 2, finding: "Vitesse sur mobile : insuffisante", engine: "Google" },
      { priority: 2, finding: "Pages services : peu citables", engine: "IA" },
    ] satisfies { priority: number; finding: string; engine: Engine }[],
  },

  // VIDÉO : « La preuve. Des progrès que vous voyez. Avant / Après 90 jours. »
  proof: {
    id: "preuve",
    label: "La preuve",
    title: "Des progrès que vous voyez.",
    before: { label: "Avant", seo: 0.3, geo: 0.16 },
    after: { label: "Après 90 jours", seo: 0.86, geo: 0.74 },
    caption: "Illustration · chaque client reçoit ses vrais chiffres dans son rapport.",
  },

  method: {
    id: "methode",
    label: "La méthode",
    title: "Comment ça se passe.",
    steps: [
      { title: "Cadrage", text: "Un appel pour fixer objectifs, concurrents et questions clés." },
      { title: "Analyse", text: "Votre site passé au crible de notre grille SEO et GEO." },
      { title: "Restitution", text: "Rapport et plan présentés en visio, avec votre équipe." },
      { title: "Exécution", text: "Vous corrigez en interne, ou nous vous accompagnons." },
    ],
  },

  /** FAQ. Dans les réponses, {price} et {delay} sont remplacés par site.offer. */
  faq: {
    id: "questions",
    label: "Questions",
    title: "Vos questions, nos réponses.",
    items: [
      {
        q: `Pourquoi ne pas le faire moi-même${NB}?`,
        a: "Vous pouvez essayer. Mais ce qui bloque est rarement visible : un réglage technique, la façon dont les IA lisent votre site, des informations contradictoires sur d’autres sites que le vôtre. L’audit trouve ces points, les classe par impact et vous évite des mois d’essais à l’aveugle.",
      },
      {
        q: `Le GEO remplace-t-il le SEO${NB}?`,
        a: "Non, ils se complètent. Le SEO vous fait trouver sur Google, le GEO vous fait citer par les IA. Un site peut être bien classé sur Google et absent des réponses de ChatGPT. L’audit mesure les deux.",
      },
      {
        q: `Pouvez-vous garantir que ChatGPT me citera${NB}?`,
        a: "Non, et personne ne peut le garantir honnêtement. Les réponses changent selon la question, le moment et le modèle. L’audit retire ce qui vous bloque et vous donne les meilleures chances d’être cité.",
      },
      {
        q: `Faut-il refaire mon site${NB}?`,
        a: "Rarement. La plupart des corrections se font sur le site existant. Si une refonte se justifie, le rapport dit pourquoi.",
      },
      {
        q: `De quoi avez-vous besoin pour commencer${NB}?`,
        a: "L’adresse du site suffit pour démarrer. Un accès en lecture à vos outils Google rend l’analyse plus précise. Aucun accès à votre hébergement n’est nécessaire.",
      },
      {
        q: `Qui applique les corrections${NB}?`,
        a: "Vous, votre développeur ou votre agence : chaque action du rapport dit qui doit la faire, en mots simples. Nous pouvons aussi nous en charger avec vous.",
      },
      {
        q: `Comment mesurer le résultat${NB}?`,
        a: "Avec des indicateurs suivis avant et après : visibilité sur Google, demandes reçues et présence dans les réponses des IA. Ils sont dans votre rapport.",
      },
      {
        q: `Combien coûte l’audit, et en combien de temps${NB}?`,
        a: "Tarif : {price}. Délai de livraison : {delay}. Vous recevez un devis écrit avant de commencer.",
      },
    ],
  },

  // VIDÉO : « Demandez votre audit. Découvrez ce que Google et les IA disent de votre entreprise. »
  contactSection: {
    id: "contact",
    title: "Demandez votre audit.",
    lead: "Découvrez ce que Google et les IA disent de votre entreprise.",
    pill: "Audit GEO + SEO · résultats mesurés",
    submit: "Demander mon audit",
    privacy: "Vos informations servent uniquement à répondre à votre demande.",
  },

  footer: {
    text: "réalise des audits SEO et GEO pour les entreprises qui veulent être trouvées sur Google et citées par les IA.",
  },

  // À PERSONNALISER : obligatoire en France (loi pour la confiance dans l’économie numérique).
  legal: {
    publisher: null as string | null, // ex. "Jean Dupont, entrepreneur individuel" ou "Exemple SAS"
    registration: null as string | null, // ex. "SIRET 123 456 789 00012"
    address: null as string | null,
    director: null as string | null, // directeur de la publication
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },
};

export type Site = typeof site;
