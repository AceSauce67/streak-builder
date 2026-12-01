import { site } from "@/content/site";
import { Icon } from "./Icon";
import { Rings } from "./Rings";

/** Vidéo : « Les résultats. Ce que ça va générer. » La liste à gauche, les anneaux pleins à droite. */
export function Results() {
  const { results } = site;

  return (
    <section aria-labelledby={`${results.id}-title`} id={results.id} className="overflow-x-clip py-(--section-gap)">
      <div className="container grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="grid gap-5">
          <p className="label">{results.label}</p>
          <h2 id={`${results.id}-title`} className="max-w-[12ch]">
            {results.title}
          </h2>
          <ul className="mt-8 grid gap-6">
            {results.items.map((item, i) => (
              <li key={item.title} className="flex items-center gap-4">
                <span className={`dot dot--${i + 1}`}>
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.03em]">{item.title}</h3>
                  <p className="text-lg text-ink-2">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="halo mx-auto w-[min(460px,78vw)]">
          <Rings seo={1} geo={1} />
        </div>
      </div>
    </section>
  );
}
