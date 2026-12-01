import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

/** Le constat : ce qui change entre la recherche classique et les moteurs IA. */
export function Shift() {
  const { shift } = site;

  return (
    <section aria-labelledby={`${shift.id}-title`} id={shift.id} className="py-(--section-gap)">
      <div className="container">
        <SectionHead id={`${shift.id}-title`} label={shift.label} title={shift.title} lead={shift.lead} />

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          {shift.columns.map((col) => (
            <article key={col.name} className="card p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`chip chip--${col.tone}`}>{col.tone === "seo" ? "SEO" : "GEO"}</span>
                <h3>{col.name}</h3>
              </div>
              <dl className="mt-8">
                {col.items.map((item) => (
                  <div key={item.label} className="compare-row">
                    <dt className="text-sm text-muted">{item.label}</dt>
                    <dd className="m-0 text-lg text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
