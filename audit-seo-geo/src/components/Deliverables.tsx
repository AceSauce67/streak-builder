import { site } from "@/content/site";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";

/** Largeurs des actions masquées, pour qu’elles ressemblent à du texte. */
const MASK_WIDTHS = ["82%", "68%", "74%", "60%"];

/** Ce que l’audit livre, avec un extrait du plan d’action dont les actions sont masquées. */
export function Deliverables() {
  const { deliverables, reportSample } = site;

  return (
    <section aria-labelledby={`${deliverables.id}-title`} id={deliverables.id} className="py-(--section-gap)">
      <div className="container grid gap-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start">
        <div className="grid gap-10">
          <SectionHead id={`${deliverables.id}-title`} label={deliverables.label} title={deliverables.title} />
          <ul>
            {deliverables.items.map((item) => (
              <li key={item.title} className="grid gap-1 border-t border-line py-5">
                <h3 className="text-lg">{item.title}</h3>
                <p className="text-ink-2">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <figure className="m-0 lg:sticky lg:top-28">
          <div className="report card overflow-hidden" data-kind="product">
            <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
              <p className="font-semibold text-ink">{reportSample.title}</p>
              <p className="mono text-muted">{reportSample.site}</p>
            </div>
            <table>
              <thead>
                <tr>
                  <th scope="col">Priorité</th>
                  <th scope="col">Constat</th>
                  <th scope="col">
                    <span className="inline-flex items-center gap-2">
                      Action
                      <Icon name="lock" size={14} />
                    </span>
                  </th>
                  <th scope="col">Moteur</th>
                </tr>
              </thead>
              <tbody>
                {reportSample.rows.map((row, i) => (
                  <tr key={row.finding}>
                    <td className="prio">
                      <span className={row.priority === 1 ? "chip chip--seo" : "chip chip--geo"}>P{row.priority}</span>
                    </td>
                    <td className="text-ink">{row.finding}</td>
                    <td>
                      <span className="masked" style={{ width: MASK_WIDTHS[i % MASK_WIDTHS.length] }}>
                        <span className="visually-hidden">Détail réservé au client</span>
                      </span>
                    </td>
                    <td className="engine">{row.engine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="mt-3 text-sm text-muted">{reportSample.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
