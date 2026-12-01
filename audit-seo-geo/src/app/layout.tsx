import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

/** Police de la vidéo : grotesque serrée. Inter variable, avec l’axe optique pour des titres plus nets. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const title = `${site.brand.tagline} : être trouvé sur Google et cité par les IA | ${site.brand.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: title, template: `%s | ${site.brand.name}` },
  description: site.brand.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.brand.name,
    title,
    description: site.brand.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description: site.brand.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#030306",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
