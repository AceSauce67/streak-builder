import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogPalette as c } from "@/lib/og-palette";

export const alt = `${site.brand.name} : ${site.hero.titleLines.join(" ")} ${site.hero.lead}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage : l’écran final de la vidéo, en version fixe. */
export default function OpengraphImage() {
  const ring = (r: number, w: number, from: string, to: string, track: string, p: number, id: string) => {
    const len = 2 * Math.PI * r;
    return (
      <>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r={r} fill="none" stroke={track} strokeWidth={w} />
        <circle cx="100" cy="100" r={r} fill="none" stroke={`url(#${id})`} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${len}`} strokeDashoffset={`${len * (1 - p)}`} transform="rotate(-90 100 100)" />
      </>
    );
  };

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, background: c.paper, color: c.ink }}>
        <svg width="250" height="250" viewBox="0 0 200 200">
          {ring(86, 20, c.seoLight, c.seo, "#06172e", 0.82, "s")}
          {ring(62, 20, c.geoLight, c.geo, "#140d2a", 0.68, "g")}
        </svg>
        <div style={{ display: "flex", gap: 20, fontSize: 22, letterSpacing: 5, fontWeight: 600 }}>
          <span style={{ color: c.seoLabel }}>SEO</span>
          <span style={{ color: c.geoLabel }}>GEO</span>
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>{site.hero.titleLines.join(" ")}</div>
        <div style={{ display: "flex", fontSize: 30, color: c.ink2 }}>{site.hero.lead}</div>
      </div>
    ),
    { ...size },
  );
}
