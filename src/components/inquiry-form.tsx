"use client";

import Script from "next/script";
import { useActionState, useState } from "react";
import type { FormState } from "@/app/contact/actions";
import { formFields, type FormKind } from "@/lib/inquiry";

const empty: FormState = { status: "idle", message: "", problems: {}, values: {} };
const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// One form component for both website forms (contact and schedule a tour).
export function InquiryForm({ kind, action, submitLabel }: { kind: FormKind; action: (s: FormState, d: FormData) => Promise<FormState>; submitLabel: string }) {
  const [state, formAction, pending] = useActionState(action, empty);
  const [openedAt] = useState(() => Date.now());

  if (state.status === "sent") {
    return <p role="status" className="rounded-2xl bg-sky-100 p-5 font-display text-lg font-bold">{state.message}</p>;
  }

  return (
    <form action={formAction} noValidate className="space-y-4">
      {formFields[kind].map((f) => {
        const id = `${kind}-${f.name}`;
        const problem = state.problems[f.name];
        const common = {
          id, name: f.name, required: f.required, defaultValue: state.values[f.name] ?? "",
          "aria-invalid": problem ? true : undefined, "aria-describedby": problem ? `${id}-problem` : undefined,
          className: `w-full rounded-xl border-2 bg-white px-4 py-3 text-base ${problem ? "border-red-600" : "border-sky-100 focus:border-sky-500"}`,
        };
        return (
          <div key={f.name}>
            <label htmlFor={id} className="mb-1 block font-bold">{f.label}{f.required && <span className="text-red-700"> *</span>}</label>
            {f.type === "textarea" ? <textarea rows={5} {...common} /> : <input type={f.type} autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "name" ? "name" : "off"} {...common} />}
            {problem && <p id={`${id}-problem`} className="mt-1 text-sm font-semibold text-red-700">{problem}</p>}
          </div>
        );
      })}
      {/* Robots fill in every box; people never see this one. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor={`${kind}-website`}>Leave this empty</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="openedAt" value={openedAt} />
      {turnstileKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileKey} />
        </>
      )}
      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 font-semibold text-red-800">{state.message}</p>}
      <button type="submit" disabled={pending} className="btn-sun w-full py-3 text-lg disabled:opacity-60 sm:w-auto sm:px-10">
        {pending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
