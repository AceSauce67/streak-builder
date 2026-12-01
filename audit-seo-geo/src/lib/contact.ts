import "server-only";

export type ContactFields = {
  name: string;
  email: string;
  website: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function text(form: FormData, key: string, max: number): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Ajoute https:// si l’adresse est saisie sans protocole, et vérifie qu’elle ressemble à un domaine. */
function normalizeUrl(raw: string): string | null {
  if (!raw) return null;
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(candidate);
    return url.hostname.includes(".") ? url.toString() : null;
  } catch {
    return null;
  }
}

export function readContact(form: FormData): { fields: ContactFields; errors: FieldErrors } {
  const fields: ContactFields = {
    name: text(form, "name", 120),
    email: text(form, "email", 200),
    website: text(form, "website", 300),
    message: text(form, "message", 3000),
  };
  const errors: FieldErrors = {};

  if (fields.name.length < 2) errors.name = "Indiquez votre nom.";
  if (!EMAIL.test(fields.email)) errors.email = "Cette adresse semble incomplète. Écrivez-la sous la forme nom@entreprise.fr.";
  const url = normalizeUrl(fields.website);
  if (!url) errors.website = "Indiquez l’adresse du site, par exemple votresite.fr.";
  else fields.website = url;

  return { fields, errors };
}

export type Delivery = "sent" | "unconfigured" | "failed";

/**
 * Envoie la demande. Deux canaux possibles, configurés par variables d’environnement :
 * - RESEND_API_KEY + CONTACT_TO_EMAIL (+ CONTACT_FROM_EMAIL) : e-mail via Resend
 * - CONTACT_WEBHOOK_URL : POST JSON vers Make, Zapier, n8n, Formspree…
 * Sans configuration, rien n’est envoyé et le visiteur voit l’e-mail direct.
 */
export async function deliver(fields: ContactFields): Promise<Delivery> {
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  const subject = `Demande d’audit : ${fields.website}`;
  const body = [
    `Nom : ${fields.name}`,
    `E-mail : ${fields.email}`,
    `Site : ${fields.website}`,
    "",
    fields.message || "(pas de message)",
  ].join("\n");

  try {
    if (resendKey && to) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Demande d’audit <onboarding@resend.dev>",
          to: [to],
          reply_to: fields.email,
          subject,
          text: body,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      return res.ok ? "sent" : "failed";
    }

    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, subject, receivedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(10_000),
      });
      return res.ok ? "sent" : "failed";
    }
  } catch {
    return "failed";
  }

  return "unconfigured";
}
