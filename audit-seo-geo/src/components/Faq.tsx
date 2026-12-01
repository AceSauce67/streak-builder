import { Fragment } from "react";
import { site } from "@/content/site";
import { Icon } from "./Icon";
import { SectionHead } from "./SectionHead";

/** Remplace {price} et {delay} par la valeur, ou par une case « à préciser » visible. */
function Answer({ text }: { text: string }) {
  const parts = text.split(/(\{price\}|\{delay\})/);
  return (
    <>
      {parts.map((part, i) => {
        if (part === "{price}") {
          return site.offer.price ?? (
            <span key={i} className="fill" data-fill="price">
              tarif à préciser
            </span>
          );
        }
        if (part === "{delay}") {
          return site.offer.delay ?? (
            <span key={i} className="fill" data-fill="delay">
              délai à préciser
            </span>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Faq() {
  const { faq } = site;

  return (
    <section aria-labelledby={`${faq.id}-title`} id={faq.id} className="py-(--section-gap)">
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <SectionHead id={`${faq.id}-title`} label={faq.label} title={faq.title} />

        <div className="faq">
          {faq.items.map((item) => (
            <details key={item.q}>
              <summary>
                <h3>{item.q}</h3>
                <span className="faq__icon">
                  <Icon name="plus" size={18} />
                </span>
              </summary>
              <p className="faq__answer">
                <Answer text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
