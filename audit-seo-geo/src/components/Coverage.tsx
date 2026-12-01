import { site } from "@/content/site";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";

/** Ce que l’audit vérifie : quatre piliers, chacun montré par ce qu’il produit. */
export function Coverage() {
  const { coverage } = site;
  const { technical, semantic, structured, citability } = coverage;

  return (
    <section aria-labelledby={`${coverage.id}-title`} id={coverage.id} className="py-(--section-gap)">
      <div className="container">
        <SectionHead id={`${coverage.id}-title`} label={coverage.label} title={coverage.title} lead={coverage.lead} />

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          <Pillar n={1} icon={technical.icon} title={technical.title} text={technical.text}>
            <pre className="code" tabIndex={0} aria-label="Exemple de règles robots.txt">
              <code>{technical.code}</code>
            </pre>
          </Pillar>

          <Pillar n={2} icon={semantic.icon} title={semantic.title} text={semantic.text}>
            <ul className="inset">
              {semantic.questions.map((item) => (
                <li key={item.q} className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-b-0">
                  <span className="text-ink">{item.q}</span>
                  {item.page ? <span className="mono text-seo-label">{item.page}</span> : <span className="chip chip--bad">Aucune page</span>}
                </li>
              ))}
            </ul>
          </Pillar>

          <Pillar n={3} icon={structured.icon} title={structured.title} text={structured.text}>
            <pre className="code" tabIndex={0} aria-label="Exemple de bloc JSON-LD">
              <code>{structured.code}</code>
            </pre>
          </Pillar>

          <Pillar n={4} icon={citability.icon} title={citability.title} text={citability.text}>
            <div className="inset">
              <p className="border-b border-line px-4 py-3 text-ink">{citability.question}</p>
              <ul>
                {citability.results.map((r) => (
                  <li key={r.engine} className="flex items-center justify-between gap-4 border-b border-line px-4 py-2 last:border-b-0">
                    <span className="text-ink-2">{r.engine}</span>
                    <span className={r.cited ? "chip chip--ok" : "chip chip--bad"}>{r.cited ? "Cité" : "Absent"}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Pillar>
        </div>
      </div>
    </section>
  );
}

function Pillar({ n, icon, title, text, children }: { n: 1 | 2 | 3 | 4; icon: Parameters<typeof Icon>[0]["name"]; title: string; text: string; children: React.ReactNode }) {
  return (
    <article className="card grid content-between gap-8 p-6 sm:p-10">
      <div className="grid gap-4">
        <span className={`dot dot--${n}`}>
          <Icon name={icon} />
        </span>
        <h3>{title}</h3>
        <p className="max-w-[44ch] text-ink-2">{text}</p>
      </div>
      {children}
    </article>
  );
}
