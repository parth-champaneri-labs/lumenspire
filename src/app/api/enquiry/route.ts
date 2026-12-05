import { businessEmails, validateEnquiry } from "@/lib/enquiry";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
const attempts = new Map<string, { count: number; until: number }>();
function reply(message: string, status: number) {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const allowed = new Set(["https://lumenspirelabs.com", "https://www.lumenspirelabs.com"]);
  if (process.env.NODE_ENV !== "production") allowed.add(new URL(request.url).origin);
  if (!origin || !allowed.has(origin)) return reply("Request not allowed.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply("Invalid request.", 415);
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > 12000) return reply("Request is too large.", 413);
  const reader = request.body?.getReader();
  if (!reader) return reply("Invalid request.", 400);
  let size = 0;
  const decoder = new TextDecoder();
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 12000) { await reader.cancel(); return reply("Request is too large.", 413); }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } catch { return reply("Invalid request.", 400); }
  let input: unknown;
  try { input = JSON.parse(text); } catch { return reply("Invalid request.", 400); }
  if (input && typeof input === "object" && "website" in input && input.website) return reply("Unable to submit enquiry.", 400);
  const enquiry = validateEnquiry(input);
  if (!enquiry) return reply("Please check your name, email, service and project details.", 400);

  // Best-effort per-instance limit; not a distributed rate limiter.
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  const ip = (request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const attempt = attempts.get(ip);
  if (attempt && attempt.count >= 5) return reply("Too many attempts. Please try again later or email us directly.", 429);
  if (!attempt && attempts.size >= 10000) return reply("Please try again later.", 429);
  attempts.set(ip, { count: (attempt?.count || 0) + 1, until: attempt?.until || now + 15 * 60 * 1000 });

  const smtpUser = process.env.BREVO_SMTP_USER?.trim();
  const smtpKey = process.env.BREVO_SMTP_KEY?.trim();
  if (!smtpUser || !smtpKey) return reply("Email service is not configured. Please email us directly.", 503);
  const body = [
    "New project enquiry from the Lumenspire website", "",
    "Name: " + enquiry.name, "Business: " + (enquiry.business || "Not provided"),
    "Email: " + enquiry.email, "Phone / WhatsApp: " + (enquiry.phone || "Not provided"),
    "Service: " + enquiry.service, "", "Project requirements:", enquiry.details,
  ].join("\n");
  try {
    const transport = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: smtpUser, pass: smtpKey },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    try {
      const result = await transport.sendMail({
        from: { name: "Lumenspire", address: "enquiry@notify.lumenspirelabs.com" },
        to: businessEmails.sales,
        replyTo: enquiry.email,
        subject: "New project enquiry - Lumenspire",
        text: body,
        disableFileAccess: true,
        disableUrlAccess: true,
      });
      if (!result.accepted.length) return reply("Could not send your enquiry. Please email us directly.", 502);
      return reply("Thank you. Your enquiry has been submitted.", 200);
    } finally { transport.close(); }
  } catch {
    return reply("We could not confirm submission. Please email us directly or try again later.", 502);
  }
}
