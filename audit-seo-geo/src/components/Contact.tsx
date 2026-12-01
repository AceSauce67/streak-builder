import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Rings } from "./Rings";
import { SeoGeoLabel } from "./SectionHead";

/** Vidéo : « Demandez votre audit. » Les anneaux pleins, la pilule, puis le formulaire. */
export function Contact() {
  const { contactSection: c, contact } = site;

  return (
    <section aria-labelledby={`${c.id}-title`} id={c.id} className="overflow-x-clip pt-(--section-gap) pb-(--section-gap-s)">
      <div className="container grid justify-items-center gap-8 text-center">
        <div className="halo w-[min(260px,56vw)]">
          <Rings seo={1} geo={1} />
        </div>
        <div className="grid justify-items-center gap-5">
          <SeoGeoLabel />
          <h2 id={`${c.id}-title`}>{c.title}</h2>
          <p className="lead max-w-[48ch]">{c.lead}</p>
        </div>
        <a className="btn btn--primary max-w-full whitespace-normal text-center leading-tight" href="#formulaire">
          {c.pill}
        </a>

        <div id="formulaire" className="card mt-10 w-full max-w-[760px] p-6 text-left sm:p-10">
          <ContactForm submitLabel={c.submit} directEmail={contact.email} privacy={c.privacy} />
          <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
            <div className="grid gap-1">
              <dt className="text-sm text-muted">Ou directement par e-mail</dt>
              <dd className="m-0">
                <a className="link" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </dd>
            </div>
            {contact.phone ? (
              <div className="grid gap-1">
                <dt className="text-sm text-muted">Par téléphone</dt>
                <dd className="m-0">
                  <a className="link" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                    {contact.phone}
                  </a>
                </dd>
              </div>
            ) : null}
            {contact.bookingUrl ? (
              <div className="grid gap-1">
                <dt className="text-sm text-muted">Par rendez-vous</dt>
                <dd className="m-0">
                  <a className="link" href={contact.bookingUrl} rel="noopener" target="_blank">
                    Choisir un créneau
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </section>
  );
}
