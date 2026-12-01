"use client";

import { useRef } from "react";

type Item = { label: string; href: string };

/** Menu des sections sous 60rem. Fonctionne sans JavaScript (details/summary) ; le script le referme après un clic. */
export function MobileMenu({ items, action }: { items: Item[]; action: Item }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");

  return (
    <details ref={ref} className="menu lg:hidden">
      <summary className="btn btn--ghost btn--small" aria-label="Menu des sections">
        Menu
      </summary>
      <nav aria-label="Sections" className="menu__panel">
        <ul className="container grid gap-1 py-4">
          {items.map((item) => (
            <li key={item.href}>
              <a className="navlink w-full text-md" href={item.href} onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3 sm:hidden">
            <a className="btn btn--primary w-full" href={action.href} onClick={close}>
              {action.label}
            </a>
          </li>
        </ul>
      </nav>
    </details>
  );
}
