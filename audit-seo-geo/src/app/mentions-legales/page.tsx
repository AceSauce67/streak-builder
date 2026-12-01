import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Éditeur, hébergeur et données personnelles du site ${site.brand.name}.`,
  alternates: { canonical: "/mentions-legales" },
};

function Value({ value, missing }: { value: string | null; missing: string }) {
  return value ? <>{value}</> : <span className="fill">{missing}</span>;
}

export default function LegalPage() {
  const { legal, contact, brand } = site;

  return (
    <>
    <main id="main" className="container py-(--section-gap-s)">
      <p>
        <Link className="link" href="/">
          Retour à l’accueil
        </Link>
      </p>

      <h1 className="mt-10 text-[length:var(--text-section)]">Mentions légales</h1>

      <div className="mt-16 grid max-w-[65ch] gap-10 text-ink-2">
        <section className="grid gap-3">
          <h2 className="text-title">Éditeur du site</h2>
          <p>
            <Value value={legal.publisher} missing="nom ou raison sociale à préciser" />
            <br />
            <Value value={legal.registration} missing="SIRET ou RCS à préciser" />
            <br />
            <Value value={legal.address} missing="adresse à préciser" />
            <br />
            Contact :{" "}
            <a className="link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </p>
          <p>
            Directeur de la publication : <Value value={legal.director} missing="nom à préciser" />
          </p>
        </section>

        <section className="grid gap-3">
          <h2 className="text-title">Hébergement</h2>
          <p>{legal.host}</p>
        </section>

        <section className="grid gap-3">
          <h2 className="text-title">Données personnelles</h2>
          <p>
            Les informations envoyées par le formulaire de contact (nom, e-mail, adresse du site, message) servent
            uniquement à répondre à votre demande d’audit. Elles ne sont ni vendues ni cédées. Vous pouvez demander leur
            consultation ou leur suppression en écrivant à{" "}
            <a className="link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            .
          </p>
          <p>Ce site n’utilise ni cookie publicitaire ni outil de suivi.</p>
        </section>

        <section className="grid gap-3">
          <h2 className="text-title">Propriété intellectuelle</h2>
          <p>Les textes et éléments graphiques de ce site appartiennent à {brand.name}, sauf mention contraire.</p>
        </section>
      </div>
    </main>
    <SiteFooter />
    </>
  );
}
