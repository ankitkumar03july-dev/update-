import { createFileRoute } from "@tanstack/react-router";

const RECIPIENT = "info@aerodronerobotics.com";
const ALLOWED_TOPICS = new Set([
  "General Enquiry",
  "Drone Manufacturing",
  "Drone Training",
  "Drone as a Service (DaaS)",
  "UAV / Custom Engineering",
  "Partnerships",
  "Media & Other Enquiries",
]);

type EnquiryPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  organisation?: unknown;
  topic?: unknown;
  message?: unknown;
  website?: unknown;
};

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const contentType = request.headers.get("content-type") || "";
        if (!contentType.toLowerCase().includes("application/json")) {
          return Response.json({ error: "Please submit the form using the website." }, { status: 415 });
        }

        let input: EnquiryPayload;
        try {
          input = (await request.json()) as EnquiryPayload;
        } catch {
          return Response.json({ error: "Invalid form submission." }, { status: 400 });
        }

        // Quietly accept honeypot submissions without sending spam.
        if (clean(input.website, 200)) return Response.json({ success: true });

        const name = clean(input.name, 120);
        const email = clean(input.email, 254);
        const phone = clean(input.phone, 40);
        const organisation = clean(input.organisation, 160);
        const topicInput = clean(input.topic, 80);
        const topic = ALLOWED_TOPICS.has(topicInput) ? topicInput : "General Enquiry";
        const message = clean(input.message, 5000);

        if (!name || !email || !message) {
          return Response.json({ error: "Please complete your name, email address and message." }, { status: 400 });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || /[\r\n]/.test(email)) {
          return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
        }

        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.RESEND_FROM_EMAIL;
        if (!apiKey || !from) {
          console.error("Contact form email is not configured: RESEND_API_KEY or RESEND_FROM_EMAIL is missing.");
          return Response.json({ error: "The enquiry service is temporarily unavailable. Please email us directly." }, { status: 503 });
        }

        const submittedAt = new Date().toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "medium",
          timeZone: "Asia/Kolkata",
        });
        const subject = `${topic} — Website Enquiry from ${name}`.slice(0, 240);
        const fields: Array<[string, string]> = [
          ["Full Name", name],
          ["Email Address", email],
          ["Phone Number", phone || "Not provided"],
          ["Organisation", organisation || "Not provided"],
          ["Enquiry Type", topic],
          ["Submitted At (IST)", submittedAt],
        ];
        const htmlRows = fields.map(([label, value]) =>
          `<tr><td style="padding:10px 12px;border-bottom:1px solid #e8e8e8;color:#666;font-size:13px;width:34%;vertical-align:top">${escapeHtml(label)}</td><td style="padding:10px 12px;border-bottom:1px solid #e8e8e8;color:#171717;font-size:14px;vertical-align:top">${escapeHtml(value)}</td></tr>`,
        ).join("");
        const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#171717;max-width:680px;margin:0 auto"><div style="background:#111820;padding:24px 28px;border-bottom:4px solid #ef8030"><p style="margin:0;color:#ef8030;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase">AeroDrone Robotics</p><h1 style="margin:10px 0 0;color:#fff;font-size:24px">New Website Enquiry</h1></div><div style="padding:24px 8px"><p style="font-size:15px;line-height:1.6">A visitor has submitted an enquiry through the AeroDrone Robotics website.</p><table role="presentation" style="border-collapse:collapse;width:100%;border:1px solid #e8e8e8">${htmlRows}</table><h2 style="margin:26px 0 10px;font-size:17px">Message</h2><div style="padding:16px;background:#f7f7f6;border-left:3px solid #ef8030;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7;font-size:14px">${escapeHtml(message)}</div><p style="margin-top:24px;color:#777;font-size:12px">This notification was sent automatically from the AeroDrone Robotics website contact form.</p></div></div>`;
        const text = `NEW WEBSITE ENQUIRY — AERODRONE ROBOTICS\n\n${fields.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nMessage:\n${message}\n\nSubmitted through the AeroDrone Robotics website.`;

        try {
          const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from,
              to: [RECIPIENT],
              reply_to: email,
              subject,
              html,
              text,
            }),
          });
          if (!response.ok) {
            const detail = await response.text();
            console.error("Resend email delivery request failed:", response.status, detail.slice(0, 500));
            return Response.json({ error: "We couldn't send your enquiry right now. Please try again shortly." }, { status: 502 });
          }
          return Response.json({ success: true });
        } catch (error) {
          console.error("Contact form email request failed:", error);
          return Response.json({ error: "We couldn't send your enquiry right now. Please try again shortly." }, { status: 502 });
        }
      },
    },
  },
});
