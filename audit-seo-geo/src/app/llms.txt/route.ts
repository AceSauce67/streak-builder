import { site } from "@/content/site";
import { resolveOfferText, siteUrl } from "@/lib/seo";

/**
 * /llms.txt : résumé du site en Markdown pour les moteurs IA (proposition llmstxt.org).
 * Généré depuis src/content/site.ts, donc toujours à jour avec la page.
 */
export function GET() {
  const url = siteUrl();
  const plain = (s: string) => s.replace(/ /g, " ");

  const lines = [
    `# ${site.brand.name}`,
    "",
    `> ${site.brand.description}`,
    "",
    `## ${site.results.title}`,
    "",
    ...site.results.items.map((r) => `- ${r.title} : ${r.text}`),
    "",
    "## L’audit",
    "",
    ...site.deliverables.items.map((d) => `- ${d.title} : ${d.text}`),
    "",
    "## Méthode",
    "",
    ...site.method.steps.map((s, i) => `${i + 1}. ${s.title} : ${s.text}`),
    "",
    "## Questions fréquentes",
    "",
    ...site.faq.items.flatMap((f) => [`### ${plain(f.q)}`, "", resolveOfferText(f.a), ""]),
    "## Liens",
    "",
    `- [Page d’accueil](${url}/)`,
    `- [Demander l’audit](${url}/#contact)`,
    `- [Mentions légales](${url}/mentions-legales)`,
    `- Contact : ${site.contact.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
