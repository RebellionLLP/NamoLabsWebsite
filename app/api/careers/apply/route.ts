import { NextResponse } from "next/server";
import { CAREERS_TO_EMAIL, FROM_EMAIL, getResend } from "@/lib/resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const asString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const row = (label: string, value: string) =>
  `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`;

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function parseBody(request: Request): Promise<Record<string, unknown> | null> {
  const contentType = request.headers.get("content-type") || "";
  try {
    if (contentType.includes("application/json")) {
      const json = await request.json();
      return (json && typeof json === "object" ? json : {}) as Record<string, unknown>;
    }
    if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      const fd = await request.formData();
      const obj: Record<string, unknown> = {};
      fd.forEach((v, k) => {
        if (typeof v === "string") obj[k] = v;
      });
      return obj;
    }
    const json = await request.json();
    return (json && typeof json === "object" ? json : {}) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const wantsJson =
    (request.headers.get("accept") || "").includes("application/json") ||
    (request.headers.get("content-type") || "").includes("application/json");

  const body = await parseBody(request);
  if (!body) {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot trap for automated spam bots: silently acknowledge without emailing.
  const honeypot = asString(body.website_hp);
  if (honeypot) {
    if (!wantsJson) {
      return NextResponse.redirect(new URL("/careers?submitted=1#apply", request.url), 303);
    }
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const name = asString(body.name);
  const email = asString(body.email);
  const area = asString(body.area) || "General / other";
  const location = asString(body.location);
  const portfolio = asString(body.portfolio);
  const message = asString(body.message);

  const errors: string[] = [];
  if (!name) {
    errors.push("Full name is required.");
  } else if (name.length > 120) {
    errors.push("Full name must be 120 characters or fewer.");
  }

  if (!email) {
    errors.push("Email address is required.");
  } else if (!EMAIL_RE.test(email)) {
    errors.push("Enter an email address in the format you@example.com.");
  }

  if (area.length > 80) {
    errors.push("Area of interest is too long.");
  }

  if (location.length > 120) {
    errors.push("Location must be 120 characters or fewer.");
  }

  if (portfolio) {
    if (portfolio.length > 500 || !isValidHttpUrl(portfolio)) {
      errors.push("Portfolio or CV link must be a valid http:// or https:// URL.");
    }
  }

  if (!message) {
    errors.push("Tell us about your work before sending your application.");
  } else if (message.length < 20) {
    errors.push("Please write at least 20 characters about your work.");
  } else if (message.length > 5000) {
    errors.push("Application note must be 5,000 characters or fewer.");
  }

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join(" "), errors }, { status: 400 });
  }

  const subject = `[Open Application] ${name} — ${area}`;

  const portfolioHtml = portfolio
    ? `<p><strong>Portfolio / Link:</strong> <a href="${escapeHtml(portfolio)}">${escapeHtml(portfolio)}</a></p>`
    : "";

  const html = `
    <h2>New Open Application</h2>
    ${row("Name", name)}
    ${row("Email", email)}
    ${row("Area of Interest", area)}
    ${location ? row("Location", location) : ""}
    ${portfolioHtml}
    ${row("Received", new Date().toISOString())}
    <h3>Note:</h3>
    <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
  `;

  try {
    const { data, error } = await getResend().emails.send({
      from: FROM_EMAIL,
      to: CAREERS_TO_EMAIL,
      replyTo: email,
      subject,
      html,
    });

    if (error) {
      console.error("Resend rejected careers application:", error);
      return NextResponse.json(
        { error: "Unable to send your application right now. Please try again or email us directly." },
        { status: 502 }
      );
    }

    console.log("Careers application sent:", data?.id);
    if (!wantsJson) {
      return NextResponse.redirect(new URL("/careers?submitted=1#apply", request.url), 303);
    }
    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (err) {
    console.error("Error sending careers application:", err);
    return NextResponse.json(
      { error: "Unable to send your application right now. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
