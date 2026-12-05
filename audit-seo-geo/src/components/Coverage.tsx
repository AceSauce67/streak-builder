import { site } from "@/content/site";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";

/**
 * Ce que l’audit vérifie : les questions auxquelles il répond, pas la façon d’y répondre.
 * La méthode et les corrections restent dans le rapport du client.
 */
export function Coverage() {
  const { coverage, hero } = site;
  const { citability } = coverage;

  return (
    <section aria-labelledby={`${coverage.id}-title`} id={coverage.id} className="py-(--section-gap)">
      <div className="container">
        <SectionHead id={`${coverage.id}-title`} label={coverage.label} title={coverage.title} lead={coverage.lead} />

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          {coverage.pillars.map((pillar, i) => (
            <article key={pillar.title} className="card grid content-start gap-4 p-6 sm:p-10">
              <div className="flex items-center gap-3">
                <span className={`dot dot--${i + 1}`}>
                  <Icon name={pillar.icon} />
                </span>
                <p className="label">{pillar.title}</p>
              </div>
              <h3 className="max-w-[24ch] text-[length:var(--text-xl)]">{pillar.question}</h3>
              <p className="max-w-[44ch] text-ink-2">{pillar.text}</p>
            </article>
          ))}

          <article className="card grid content-start gap-4 p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="dot dot--4">
                <Icon name={citability.icon} />
              </span>
              <p className="label">{citability.title}</p>
            </div>
            <h3 className="max-w-[24ch] text-[length:var(--text-xl)]">{citability.question}</h3>
            <p className="max-w-[44ch] text-ink-2">{citability.text}</p>
            <div className="inset mt-2">
              <p className="border-b border-line px-4 py-3 text-ink">{citability.sample}</p>
              <ul>
                {citability.results.map((r) => (
                  <li key={r.engine} className="flex items-center justify-between gap-4 border-b border-line px-4 py-2 last:border-b-0">
                    <span className="text-ink-2">{r.engine}</span>
                    <span className={r.cited ? "chip chip--ok" : "chip chip--bad"}>{r.cited ? "Cité" : "Absent"}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 text-ink-2">
            <span className="text-muted">
              <Icon name="lock" size={20} />
            </span>
            Les points de contrôle et la façon de corriger chacun sont dans votre rapport.
          </p>
          <a className="btn btn--primary" href={hero.primary.href}>
            {hero.primary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
