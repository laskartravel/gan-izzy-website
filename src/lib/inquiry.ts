// The two website forms (contact and schedule a tour): which fields they have, how they are
// checked, and the email the camp office receives. No sending here, so it is easy to test.

export type FormKind = "contact" | "tour";

type Field = { name: string; label: string; required: boolean; type: "text" | "email" | "tel" | "textarea" };

export const formFields: Record<FormKind, Field[]> = {
  contact: [
    { name: "name", label: "Full name", required: true, type: "text" },
    { name: "email", label: "Email", required: true, type: "email" },
    { name: "phone", label: "Phone number", required: true, type: "tel" },
    { name: "message", label: "Your message", required: true, type: "textarea" },
  ],
  tour: [
    { name: "name", label: "Full name", required: true, type: "text" },
    { name: "phone", label: "Phone number", required: true, type: "tel" },
    { name: "email", label: "Email", required: true, type: "email" },
    { name: "bestTime", label: "What day and time is best for you?", required: false, type: "text" },
    { name: "altTime", label: "Alternate day and time", required: false, type: "text" },
    { name: "heardFrom", label: "Where did you hear about Gan Izzy?", required: false, type: "text" },
  ],
};

export type Values = Record<string, string>;
export type Problems = Record<string, string>;

const MAX_LENGTH = 4000;

/** Reads the form's fields and lists any problems (field name → message). */
export function checkForm(kind: FormKind, data: FormData): { values: Values; problems: Problems } {
  const values: Values = {};
  const problems: Problems = {};
  for (const field of formFields[kind]) {
    const value = String(data.get(field.name) ?? "").trim();
    values[field.name] = value;
    if (field.required && !value) problems[field.name] = `Please fill in ${field.label.toLowerCase()}.`;
    else if (value.length > MAX_LENGTH) problems[field.name] = "This is too long.";
    else if (value && field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) problems[field.name] = "Please check the email address.";
    else if (value && field.type === "tel" && value.replace(/\D/g, "").length < 10) problems[field.name] = "Please include the area code.";
  }
  return { values, problems };
}

/** Signs of a robot: the hidden "website" box is filled in, or the form was sent within 3 seconds of opening. */
export function looksLikeSpam(data: FormData, now = Date.now()) {
  if (String(data.get("website") ?? "") !== "") return true;
  const openedAt = Number(data.get("openedAt"));
  return !openedAt || now - openedAt < 3000;
}

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** The email the camp office gets. */
export function officeEmail(kind: FormKind, values: Values) {
  const subject = kind === "tour" ? `Tour request from ${values.name}` : `Website message from ${values.name}`;
  const rows = formFields[kind]
    .filter((f) => values[f.name])
    .map((f) => `<p><b>${escapeHtml(f.label)}</b><br>${escapeHtml(values[f.name]).replaceAll("\n", "<br>")}</p>`)
    .join("");
  return { subject, html: `<p>Sent from the Gan Izzy website (${kind === "tour" ? "Schedule a Tour" : "Contact Us"} form).</p>${rows}` };
}
