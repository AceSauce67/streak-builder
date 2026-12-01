import Link from "next/link";
import { site } from "@/content/site";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-(--z-sticky-nav)">
      <div className="container flex h-16 items-center gap-6">
        <Link href="/#top" className="wordmark" aria-label={`${site.brand.name}, retour en haut de page`}>
          {site.brand.name}
        </Link>

        <nav aria-label="Sections" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a className="navlink" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a className="btn btn--primary btn--small hidden sm:inline-flex" href={site.hero.primary.href}>
            {site.hero.primary.label}
          </a>
          <MobileMenu items={site.nav} action={site.hero.primary} />
        </div>
      </div>
    </header>
  );
}
