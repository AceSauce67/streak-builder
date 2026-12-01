import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container flex flex-col gap-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-[56ch] text-sm text-ink-2">
          <span className="font-semibold text-ink">{site.brand.name}</span> {site.footer.text}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li>
            <a className="link" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>
          </li>
          <li>
            <Link className="link" href="/mentions-legales">
              Mentions légales
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
