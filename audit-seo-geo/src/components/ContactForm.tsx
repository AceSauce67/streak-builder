"use client";

import { useActionState, useEffect, useRef } from "react";
import { requestAudit, type ContactState } from "@/app/actions";

const initialState: ContactState = { status: "idle" };

type Props = { submitLabel: string; directEmail: string; privacy: string };

export function ContactForm({ submitLabel, directEmail, privacy }: Props) {
  const [state, formAction, pending] = useActionState(requestAudit, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const errors = state.errors ?? {};

  // Après une erreur, le curseur va sur le premier champ à corriger.
  useEffect(() => {
    if (state.status !== "invalid") return;
    const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    first?.focus();
  }, [state]);

  const mailto = `mailto:${directEmail}?subject=${encodeURIComponent("Demande d’audit SEO et GEO")}`;

  return (
    <form ref={formRef} action={formAction} noValidate className="grid gap-6" aria-describedby="form-status">
      <Field id="name" label="Votre nom" error={errors.name}>
        <input id="name" name="name" type="text" autoComplete="name" required className="input" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "name-error" : undefined} />
      </Field>

      <Field id="email" label="E-mail professionnel" error={errors.email}>
        <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required className="input" aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "email-error" : undefined} />
      </Field>

      <Field id="website" label="Site à auditer" error={errors.website}>
        <input id="website" name="website" type="text" inputMode="url" autoComplete="url" placeholder="votresite.fr" required className="input" aria-invalid={errors.website ? true : undefined} aria-describedby={errors.website ? "website-error" : undefined} />
      </Field>

      <Field id="message" label="Votre question principale" optional>
        <textarea id="message" name="message" rows={4} className="input" />
      </Field>

      <div className="trap" aria-hidden="true">
        <label htmlFor="fax">Ne pas remplir</label>
        <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-3">
        <button type="submit" className="btn btn--primary w-full sm:w-auto sm:justify-self-start" aria-busy={pending ? true : undefined} disabled={pending}>
          {pending ? "Envoi en cours…" : submitLabel}
        </button>
        <p className="text-sm text-muted">{privacy}</p>
      </div>

      <div id="form-status" role="status" aria-live="polite" className="form-status" data-tone={toneOf(state.status)}>
        {state.status === "sent" && state.email ? <>Demande envoyée. La réponse arrivera à {state.email}.</> : null}
        {state.status === "invalid" ? <>Certains champs sont à corriger.</> : null}
        {state.status === "unconfigured" ? (
          <>
            Rien n’a été envoyé : ce formulaire n’est pas encore relié. Écrivez directement à{" "}
            <a className="link" href={mailto}>
              {directEmail}
            </a>
            .
          </>
        ) : null}
        {state.status === "failed" ? (
          <>
            L’envoi n’a pas abouti. Réessayez dans une minute, ou écrivez à{" "}
            <a className="link" href={mailto}>
              {directEmail}
            </a>
            .
          </>
        ) : null}
      </div>
    </form>
  );
}

function toneOf(status: ContactState["status"]) {
  if (status === "sent") return "ok";
  if (status === "invalid" || status === "failed") return "bad";
  return undefined;
}

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional ? <span className="optional"> (facultatif)</span> : null}
      </label>
      {children}
      {optional ? null : (
        <p id={`${id}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  );
}
