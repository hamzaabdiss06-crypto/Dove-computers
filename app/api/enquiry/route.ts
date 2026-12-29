import { NextResponse } from "next/server";
import { business, whatsappLink } from "@/lib/business";

export const runtime = "nodejs";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
  message?: string;
  composed?: string;
  company?: string;
}

const phonePattern = /^(\+?254|0)(7|1)\d{8}$/;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let payload: EnquiryPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept and discard obvious bot submissions.
  if (payload.company && payload.company.trim().length > 0) {
    return NextResponse.json({ ok: true, delivered: false, whatsappUrl: whatsappLink("") });
  }

  const name = (payload.name ?? "").trim();
  const phone = (payload.phone ?? "").replace(/[\s-]/g, "");
  const email = (payload.email ?? "").trim();
  const interest = (payload.interest ?? "").trim();
  const message = (payload.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 422 });
  }
  if (!phonePattern.test(phone)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid Kenyan mobile number." },
      { status: 422 },
    );
  }
  if (message.length < 5 || message.length > 2000) {
    return NextResponse.json(
      { ok: false, error: "Please tell us briefly what you need (5–2000 characters)." },
      { status: 422 },
    );
  }

  const composed =
    payload.composed?.trim() ||
    [
      `Hello Dove Computers, my name is ${name}.`,
      interest ? `I am interested in: ${interest}.` : "",
      message,
      `You can reach me on ${phone}.`,
      email ? `Email: ${email}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const whatsappUrl = whatsappLink(composed);
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL ?? business.email;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  let delivered = false;

  if (apiKey && from) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email || undefined,
          subject: `Website enquiry — ${interest || "General"} — ${name}`,
          html: `<h2>New enquiry from the Dove Computers website</h2>
<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
<p><strong>Email:</strong> ${escapeHtml(email || "Not provided")}</p>
<p><strong>Interest:</strong> ${escapeHtml(interest || "General")}</p>
<p><strong>Message:</strong></p>
<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>`,
        }),
      });

      delivered = response.ok;
      if (!delivered) {
        console.error("Enquiry email failed", response.status, await response.text());
      }
    } catch (error) {
      console.error("Enquiry email error", error);
    }
  }

  return NextResponse.json({ ok: true, delivered, whatsappUrl });
}
