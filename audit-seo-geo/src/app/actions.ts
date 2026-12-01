"use server";

import { deliver, readContact, type FieldErrors } from "@/lib/contact";

export type ContactState = {
  status: "idle" | "invalid" | "sent" | "unconfigured" | "failed";
  errors?: FieldErrors;
  email?: string;
};

export async function requestAudit(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Champ piège invisible : un humain le laisse vide, un robot le remplit.
  if (typeof form.get("fax") === "string" && form.get("fax") !== "") {
    return { status: "sent" };
  }

  const { fields, errors } = readContact(form);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const result = await deliver(fields);
  return { status: result, email: fields.email };
}
