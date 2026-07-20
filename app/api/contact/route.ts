import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/site";

export const runtime = "nodejs";

const MAX_CV_BYTES = 4 * 1024 * 1024;
const MAX_TEXT_LENGTH = 5000;

const FORM_TYPES = ["business", "recruitment", "training", "talent"] as const;
type FormType = (typeof FORM_TYPES)[number];

const SUBJECTS: Record<FormType, string> = {
  business: "New Business Enquiry",
  recruitment: "New Recruitment Request",
  training: "New Training Enquiry",
  talent: "New Talent Network Registration",
};

/** Field labels shown in the notification email, in display order. */
const FIELD_LABELS: Array<[key: string, label: string]> = [
  ["name", "Name"],
  ["company", "Company / Organisation"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["location", "Location"],
  ["profession", "Profession"],
  ["experience", "Experience"],
  ["languages", "Languages"],
  ["service", "Service / Programme"],
  ["message", "Message"],
];

function clean(value: FormDataEntryValue | null): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, MAX_TEXT_LENGTH);
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: NextRequest) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending anything.
  if (clean(form.get("website"))) {
    return NextResponse.json({ ok: true });
  }

  const formType = clean(form.get("formType")) as FormType;
  if (!FORM_TYPES.includes(formType)) {
    return NextResponse.json({ error: "Unknown form type" }, { status: 400 });
  }

  const name = clean(form.get("name"));
  const email = clean(form.get("email"));
  const message = clean(form.get("message"));
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  // Optional CV attachment (talent registrations).
  let attachment: { filename: string; content: Buffer } | undefined;
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    if (cv.size > MAX_CV_BYTES) {
      return NextResponse.json({ error: "CV file too large" }, { status: 400 });
    }
    const allowed = [".pdf", ".doc", ".docx"];
    const nameLower = cv.name.toLowerCase();
    if (!allowed.some((ext) => nameLower.endsWith(ext))) {
      return NextResponse.json({ error: "Unsupported CV file type" }, { status: 400 });
    }
    attachment = {
      filename: cv.name,
      content: Buffer.from(await cv.arrayBuffer()),
    };
  }

  const locale = clean(form.get("locale")) || "en";
  const subject = `${SUBJECTS[formType]} — ${name}`;

  const rows = FIELD_LABELS.map(([key, label]) => {
    const value = clean(form.get(key));
    if (!value) return "";
    return `<tr>
      <td style="padding:8px 16px 8px 0;color:#6d7069;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td>
      <td style="padding:8px 0;color:#1a1c1a;font-size:14px;line-height:1.6;">${escapeHtml(value).replace(/\n/g, "<br/>")}</td>
    </tr>`;
  }).join("");

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;">
    <div style="background:#0a2318;padding:24px 28px;border-radius:12px 12px 0 0;">
      <p style="margin:0;color:#c2a14d;font-size:11px;letter-spacing:2px;text-transform:uppercase;">AFUENI — afueni.com</p>
      <h1 style="margin:8px 0 0;color:#faf8f2;font-size:20px;">${SUBJECTS[formType]}</h1>
    </div>
    <div style="border:1px solid #e5e1d6;border-top:none;border-radius:0 0 12px 12px;padding:24px 28px;">
      <table style="border-collapse:collapse;width:100%;">${rows}</table>
      <p style="margin-top:20px;padding-top:16px;border-top:1px solid #e5e1d6;color:#6d7069;font-size:12px;">
        Submitted from the ${locale.toUpperCase()} site${attachment ? " · CV attached" : ""}.
        Reply directly to this email to answer ${escapeHtml(name)}.
      </p>
    </div>
  </div>`;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;
  const from = process.env.EMAIL_FROM || "AFUENI Website <onboarding@resend.dev>";

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] RESEND_API_KEY not set — logging submission instead:", {
        formType,
        name,
        email,
        hasAttachment: !!attachment,
      });
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[contact] RESEND_API_KEY is not configured");
    return NextResponse.json({ error: "Email service not configured" }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject,
    html,
    attachments: attachment ? [attachment] : undefined,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
