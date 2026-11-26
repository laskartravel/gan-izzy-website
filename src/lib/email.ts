// Sends an email through Resend (resend.com) using its web address; no extra library needed.
// Returns false when email isn't set up or Resend refuses, so the form can say so.
export async function sendEmail(msg: { to: string; replyTo: string; subject: string; html: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Form not sent: RESEND_API_KEY is not set.");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? "Gan Izzy Day Camp <rl@jewishcenter.info>",
        to: [msg.to],
        reply_to: msg.replyTo,
        subject: msg.subject,
        html: msg.html,
      }),
    });
    if (!res.ok) console.error("Form not sent: Resend said", res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (error) {
    console.error("Form not sent:", error);
    return false;
  }
}
