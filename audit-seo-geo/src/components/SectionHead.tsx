type Props = {
  id: string;
  label?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
};

/** Intitulé en petites capitales, grand titre blanc, phrase grise : l’enchaînement de la vidéo. */
export function SectionHead({ id, label, title, lead, align = "left" }: Props) {
  const center = align === "center";
  return (
    <div className={`grid gap-5 ${center ? "justify-items-center text-center" : ""}`}>
      {label ? <p className="label">{label}</p> : null}
      <h2 id={id} className={center ? "max-w-[18ch]" : "max-w-[16ch]"}>
        {title}
      </h2>
      {lead ? <p className={`lead max-w-[40ch] ${center ? "mx-auto" : ""}`}>{lead}</p> : null}
    </div>
  );
}

/** « SEO  GEO » en bleu et violet, comme dans la vidéo. */
export function SeoGeoLabel() {
  return (
    <p className="label" aria-label="SEO et GEO">
      <span className="label--seo">SEO</span>
      <span className="label--geo">GEO</span>
    </p>
  );
}
