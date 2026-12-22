"use server";

import { passedHumanCheck } from "@/lib/human-check";
import { sendEmail } from "@/lib/email";
import { checkForm, looksLikeSpam, officeEmail, type FormKind, type Problems, type Values } from "@/lib/inquiry";
import { phoneDisplay, site } from "@/site.config";

export type FormState = { status: "idle" | "sent" | "error"; message: string; problems: Problems; values: Values };

const cantSend = `Sorry, your message could not be sent. Please call ${phoneDisplay} or email ${site.email}.`;

// Checks the form and emails it to the camp office. It only says "sent" when the email really went out.
async function submit(kind: FormKind, data: FormData): Promise<FormState> {
  const { values, problems } = checkForm(kind, data);
  if (Object.keys(problems).length) return { status: "error", message: "Please fix the highlighted fields.", problems, values };
  if (looksLikeSpam(data) || !(await passedHumanCheck(String(data.get("cf-turnstile-response") ?? "")))) {
    return { status: "error", message: cantSend, problems: {}, values };
  }
  const { subject, html } = officeEmail(kind, values);
  const sent = await sendEmail({ to: process.env.CONTACT_TO ?? site.formsTo, replyTo: values.email, subject, html });
  if (!sent) return { status: "error", message: cantSend, problems: {}, values };
  return { status: "sent", message: kind === "tour" ? "Thank you! We’ll be in touch to set up your tour." : "Thank you! Your message was sent to the camp office.", problems: {}, values: {} };
}

export async function sendContact(_prev: FormState, data: FormData) {
  return submit("contact", data);
}

export async function sendTour(_prev: FormState, data: FormData) {
  return submit("tour", data);
}
