import { site } from "@/content/site";
import { Rings } from "./Rings";
import { SectionHead } from "./SectionHead";

/** Vidéo : « La preuve. Des progrès que vous voyez. » Avant / après, en anneaux. */
export function Proof() {
  const { proof } = site;

  return (
    <section aria-labelledby={`${proof.id}-title`} id={proof.id} className="overflow-x-clip py-(--section-gap)">
      <div className="container">
        <SectionHead id={`${proof.id}-title`} label={proof.label} title={proof.title} align="center" />

        <div className="mx-auto mt-16 grid max-w-[880px] grid-cols-2 gap-6 sm:gap-16">
          <figure className="m-0 grid justify-items-center gap-6">
            <div className="w-full max-w-[340px]">
              <Rings seo={proof.before.seo} geo={proof.before.geo} dim label={`${proof.before.label} : anneaux SEO et GEO peu remplis (illustration)`} />
            </div>
            <figcaption className="text-lg font-bold tracking-[-0.02em] text-muted sm:text-xl">{proof.before.label}</figcaption>
          </figure>
          <figure className="m-0 grid justify-items-center gap-6">
            <div className="halo w-full max-w-[340px]">
              <Rings seo={proof.after.seo} geo={proof.after.geo} label={`${proof.after.label} : anneaux SEO et GEO presque pleins (illustration)`} />
            </div>
            <figcaption className="text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">{proof.after.label}</figcaption>
          </figure>
        </div>

        <p className="mt-12 text-center text-sm text-muted">{proof.caption}</p>
      </div>
    </section>
  );
}
