import { site } from "@/content/site";
import { SectionHead } from "./SectionHead";

/** Le déroulé, de l’appel de cadrage à l’exécution. Pastilles numérotées du bleu au lavande. */
export function Method() {
  const { method } = site;

  return (
    <section aria-labelledby={`${method.id}-title`} id={method.id} className="py-(--section-gap)">
      <div className="container">
        <SectionHead id={`${method.id}-title`} label={method.label} title={method.title} />

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {method.steps.map((step, i) => (
            <li key={step.title} className="card grid content-start gap-4 p-6 sm:p-8">
              <span className={`dot dot--num dot--${i + 1}`} aria-hidden="true">
                {i + 1}
              </span>
              <h3>
                <span className="visually-hidden">Étape {i + 1} : </span>
                {step.title}
              </h3>
              <p className="text-ink-2">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
