"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";

type Props = {
  /** Remplissage de l’anneau extérieur (SEO), de 0 à 1. */
  seo: number;
  /** Remplissage de l’anneau intérieur (GEO), de 0 à 1. */
  geo: number;
  /** Version éteinte (ex. « Avant ») : moins de lumière, mêmes formes. */
  dim?: boolean;
  /** Texte lu par les lecteurs d’écran. Absent = anneaux décoratifs, ignorés. */
  label?: string;
  className?: string;
};

const OUTER = { r: 86, w: 20 };
const INNER = { r: 62, w: 20 };
const circumference = (r: number) => 2 * Math.PI * r;

/**
 * Les deux anneaux de la vidéo : extérieur bleu = SEO, intérieur violet = GEO.
 * Le remplissage s’anime en CSS au chargement ; les anneaux plus bas dans la page
 * attendent d’être visibles. Sans JavaScript ou avec « réduire les animations »,
 * ils s’affichent directement dans leur état final.
 */
export function Rings({ seo, geo, dim = false, label, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // déjà visible : l’animation CSS joue
    el.dataset.wait = "";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete el.dataset.wait;
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rings = [
    { key: "seo", ring: OUTER, p: seo, track: "var(--color-seo-track)", from: "var(--color-seo-light)", to: "var(--color-seo)", knob: "var(--color-seo-light)" },
    { key: "geo", ring: INNER, p: geo, track: "var(--color-geo-track)", from: "var(--color-geo-light)", to: "var(--color-geo)", knob: "var(--color-geo-light)" },
  ];

  return (
    <div ref={ref} className={`rings ${dim ? "rings--dim" : ""} ${className}`}>
      <svg viewBox="0 0 200 200" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
        <defs>
          {rings.map((r) => (
            <linearGradient key={r.key} id={`${uid}-${r.key}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" style={{ stopColor: r.from }} />
              <stop offset="1" style={{ stopColor: r.to }} />
            </linearGradient>
          ))}
          {rings.map((r) => (
            <radialGradient key={r.key} id={`${uid}-${r.key}-knob`} cx="0.35" cy="0.35" r="0.75">
              <stop offset="0" style={{ stopColor: "var(--color-ink)", stopOpacity: 0.55 }} />
              <stop offset="0.45" style={{ stopColor: r.knob }} />
              <stop offset="1" style={{ stopColor: r.knob }} />
            </radialGradient>
          ))}
        </defs>

        {rings.map((r) => {
          const len = circumference(r.ring.r);
          const p = Math.min(1, Math.max(0, r.p));
          const offset = len * (1 - p);
          return (
            <g key={r.key} className={`ring ring--${r.key}`}>
              <circle cx="100" cy="100" r={r.ring.r} fill="none" style={{ stroke: r.track }} strokeWidth={r.ring.w} />
              <g className="ring-light">
                <circle
                  className="ring-arc"
                  cx="100"
                  cy="100"
                  r={r.ring.r}
                  fill="none"
                  stroke={`url(#${uid}-${r.key})`}
                  strokeWidth={r.ring.w}
                  strokeLinecap="round"
                  strokeDasharray={len}
                  strokeDashoffset={offset}
                  transform="rotate(-90 100 100)"
                  style={{ "--len": `${len}` } as CSSProperties}
                />
                {p > 0 ? (
                  <g className="ring-knob" style={{ transform: `rotate(${p * 360}deg)` }}>
                    <circle cx="100" cy={100 - r.ring.r} r={r.ring.w / 2} fill={`url(#${uid}-${r.key}-knob)`} />
                  </g>
                ) : null}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
