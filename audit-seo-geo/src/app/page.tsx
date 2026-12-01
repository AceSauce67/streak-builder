import { Contact } from "@/components/Contact";
import { Coverage } from "@/components/Coverage";
import { Deliverables } from "@/components/Deliverables";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Method } from "@/components/Method";
import { Proof } from "@/components/Proof";
import { Results } from "@/components/Results";
import { Shift } from "@/components/Shift";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { homeJsonLd, serializeJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Shift />
        <Results />
        <Coverage />
        <Deliverables />
        <Proof />
        <Method />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd()) }} />
    </>
  );
}
