import { site } from "@/content/site";
import { Rings } from "./Rings";
import { SeoGeoLabel } from "./SectionHead";

/** Ouverture de la vidéo : les anneaux, « SEO GEO », la promesse. */
export function Hero() {
  const { hero } = site;

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-x-clip">
      <div className="container grid min-h-[calc(100svh-4rem)] content-center justify-items-center gap-8 py-12 text-center sm:py-16">
        <div className="halo w-[min(300px,64vw,34svh)]">
          <Rings seo={hero.rings.seo} geo={hero.rings.geo} />
        </div>

        <div className="grid justify-items-center gap-5">
          <SeoGeoLabel />
          <h1 id="hero-title" className="hero-title">
            <span className="block sm:inline">{hero.titleLines[0]}</span> <span className="block sm:inline">{hero.titleLines[1]}</span>
          </h1>
          <p className="lead max-w-[36ch]">{hero.lead}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <a className="btn btn--primary" href={hero.primary.href}>
            {hero.primary.label}
          </a>
          <a className="btn btn--ghost" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
