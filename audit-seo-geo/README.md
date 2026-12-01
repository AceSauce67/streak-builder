# Site Audit SEO & GEO

Site vitrine pour une offre d’audit SEO et GEO (Generative Engine Optimization).
Next.js 16 (App Router), TypeScript, Tailwind CSS 4. Prêt pour Vercel.

Le style reprend la vidéo de présentation : captures de référence dans `design-ref/`.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # vérifie que le build Vercel passera
npm run lint
```

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Tous les textes, l’e-mail, le prix, le délai, les mentions légales | `src/content/site.ts` |
| Les couleurs, la police, les rayons, les espacements | `src/app/styles/tokens.css` |
| Le style des boutons, cartes, anneaux, formulaire | `src/app/globals.css` |
| Une section précise | `src/components/<Section>.tsx` |
| L’envoi du formulaire | `src/lib/contact.ts` + variables d’environnement |
| Les données structurées (JSON-LD) | `src/lib/seo.ts` |

## Architecture

```
src/
  app/
    layout.tsx            police Inter, métadonnées, balises Open Graph
    page.tsx              assemble les sections + JSON-LD de la page
    globals.css           styles des composants (Tailwind 4)
    styles/tokens.css     palette, typo, rayons (source unique)
    styles/base.css       styles de base
    actions.ts            action serveur du formulaire
    mentions-legales/     page légale
    robots.ts             robots.txt (robots IA autorisés explicitement)
    sitemap.ts            sitemap.xml
    llms.txt/route.ts     /llms.txt, résumé du site pour les IA
    opengraph-image.tsx   image de partage générée
    icon.svg              favicon
  components/
    Rings.tsx             anneaux SEO (bleu) et GEO (violet), animés
    SiteHeader, Hero, Shift (constat), Results, Coverage (ce que l’audit vérifie),
    Deliverables (+ extrait de plan d’action), Proof (avant / après), Method,
    Faq, Contact (+ ContactForm), SiteFooter
  content/site.ts         tout le contenu
  lib/seo.ts              URL du site, JSON-LD
  lib/contact.ts          validation et envoi du formulaire
```

## Formulaire de contact

Sans configuration, le formulaire **n’envoie rien** et le dit au visiteur, avec l’e-mail direct.
Pour le brancher, ajoutez dans Vercel (Settings > Environment Variables) l’une des deux options
décrites dans `.env.example` :

- **Resend** : `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
- **Webhook** : `CONTACT_WEBHOOK_URL` (Make, Zapier, n8n, Formspree…)

## Déployer sur Vercel

1. Importez le dépôt dans Vercel.
2. **Root Directory : `audit-seo-geo`** (le site est dans ce sous-dossier).
3. Ajoutez `NEXT_PUBLIC_SITE_URL` avec votre domaine final, et les variables du formulaire.
4. Déployez. Aucun autre réglage n’est nécessaire.
