import { site } from "@/content/site";

/**
 * URL publique du site.
 * 1. NEXT_PUBLIC_SITE_URL si défini (votre domaine final, ex. https://www.votredomaine.fr)
 * 2. sinon le domaine de production Vercel, fourni automatiquement au build
 * 3. sinon localhost
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** Remplace {price} et {delay} par l’offre, ou par un texte neutre pour les robots. */
export function resolveOfferText(text: string, fallback = "sur devis"): string {
  return text
    .replace("{price}", site.offer.price ?? fallback)
    .replace("{delay}", site.offer.delay ?? "précisé dans le devis");
}

/** Données structurées de la page d’accueil (schema.org, format JSON-LD). */
export function homeJsonLd() {
  const url = siteUrl();
  const orgId = `${url}/#organisation`;

  const organisation: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.brand.name,
    url,
    description: site.brand.description,
    email: site.contact.email,
    knowsAbout: [
      "Référencement naturel (SEO)",
      "Generative Engine Optimization (GEO)",
      "Données structurées JSON-LD",
      "Google AI Overviews",
      "ChatGPT",
      "Perplexity",
    ],
  };
  if (site.contact.phone) organisation.telephone = site.contact.phone;
  if (site.contact.areaServed) organisation.areaServed = site.contact.areaServed;

  const service: Record<string, unknown> = {
    "@type": "Service",
    "@id": `${url}/#audit`,
    name: "Audit SEO et GEO",
    serviceType: "Audit de référencement naturel et d’optimisation pour les moteurs génératifs",
    provider: { "@id": orgId },
    description: site.hero.lead,
  };
  if (site.offer.price) {
    service.offers = { "@type": "Offer", description: site.offer.price, priceCurrency: "EUR" };
  }

  const faq = {
    "@type": "FAQPage",
    "@id": `${url}/#faq`,
    mainEntity: site.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q.replace(/ /g, " "),
      acceptedAnswer: { "@type": "Answer", text: resolveOfferText(item.a) },
    })),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${url}/#site`,
    url,
    name: site.brand.name,
    inLanguage: "fr-FR",
    publisher: { "@id": orgId },
  };

  return { "@context": "https://schema.org", "@graph": [website, organisation, service, faq] };
}

/** Sérialise sans risque d’injection HTML (recommandation Next.js). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
