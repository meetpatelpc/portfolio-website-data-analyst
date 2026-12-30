import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot field
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept bot submissions that fill the hidden honeypot field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = sanitizeHeader(String(body.name ?? ""));
  const email = sanitizeHeader(String(body.email ?? ""));
  const subject = sanitizeHeader(String(body.subject ?? ""));
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter a valid name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { error: "Please add a subject (3–160 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { error: "Please write a message between 10 and 4,000 characters." },
      { status: 400 }
    );
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser || "patelmeet6115@gmail.com";

  if (!gmailUser || !gmailPass) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD to .env.local (see .env.example).",
        code: "NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: recipient,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: [
        "New message from your Data Analyst portfolio:",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background: #ffffff; color: #0f172a;">
          <div style="background: #0f766e; padding: 18px 24px; color: #ffffff;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.85;">Portfolio Contact Form</p>
            <h2 style="margin: 4px 0 0; font-size: 18px; font-weight: 700;">${safeSubject}</h2>
          </div>
          <div style="padding: 22px 24px;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
              <tr>
                <td style="padding: 6px 0; color: #64748b; width: 88px;"><strong>From:</strong></td>
                <td style="padding: 6px 0; color: #0f172a;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #64748b;"><strong>Email:</strong></td>
                <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #0f766e; text-decoration: none;">${safeEmail}</a></td>
              </tr>
            </table>
            <div style="padding: 16px; border-radius: 8px; background: #f8fafc; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.6; color: #1e293b;">
              ${safeMessage}
            </div>
            <p style="margin: 18px 0 0; font-size: 12px; color: #64748b;">
              Hit <strong>Reply</strong> in your email client to respond directly to ${safeName}.
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return NextResponse.json(
      {
        error:
          "Failed to send email right now. Please verify your SMTP credentials or reach out directly at patelmeet6115@gmail.com.",
      },
      { status: 502 }
    );
  }
}
