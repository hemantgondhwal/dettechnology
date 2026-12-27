import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { leadSchema, normalizeIndianPhone } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// In-memory rate limit & deduplication guards (per server instance)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const DEDUPE_WINDOW_MS = 60 * 1000;
const MIN_DWELL_MS = 1500;

const ipHits = new Map<string, number[]>();
const recentSubmissionIds = new Map<string, { id: string; expiresAt: number }>();
const recentFingerprints = new Map<string, { id: string; expiresAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return false;
}

function cleanupExpired(map: Map<string, { id: string; expiresAt: number }>) {
  const now = Date.now();
  for (const [key, entry] of map.entries()) {
    if (entry.expiresAt <= now) {
      map.delete(key);
    }
  }
}

function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

export async function POST(req: NextRequest) {
  cleanupExpired(recentSubmissionIds);
  cleanupExpired(recentFingerprints);

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiries were submitted from this connection. Please wait a few minutes or contact us via Call or WhatsApp.",
      },
      { status: 429 },
    );
  }

  // Same-origin soft check if Origin header is present
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json(
          { ok: false, error: "Cross-origin form submissions are not permitted." },
          { status: 403 },
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid request origin." },
        { status: 403 },
      );
    }
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body. Please check your form details and try again." },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Bot dwell-time check (only if client sent timestamp)
  if (
    typeof data.formStartedAt === "number" &&
    Date.now() - data.formStartedAt < MIN_DWELL_MS
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Submission rejected by spam protection. Please take a moment and try again.",
      },
      { status: 400 },
    );
  }

  // Duplicate submission guard by idempotency token
  if (data.submissionId) {
    const existing = recentSubmissionIds.get(data.submissionId);
    if (existing) {
      return NextResponse.json(
        {
          ok: true,
          id: existing.id,
          duplicate: true,
          message:
            "Thank you for contacting DET Technology! Your enquiry has already been received. Our team will get in touch with you shortly.",
        },
        { status: 200 },
      );
    }
  }

  const normalizedPhone = normalizeIndianPhone(data.phone);
  const fingerprint = crypto
    .createHash("sha256")
    .update(
      `${data.email}|${normalizedPhone}|${data.service}|${sanitizeText(data.message).toLowerCase()}`,
    )
    .digest("hex");

  const existingFingerprint = recentFingerprints.get(fingerprint);
  if (existingFingerprint) {
    return NextResponse.json(
      {
        ok: true,
        id: existingFingerprint.id,
        duplicate: true,
        message:
          "Thank you for contacting DET Technology! Your enquiry has already been received. Our team will get in touch with you shortly.",
      },
      { status: 200 },
    );
  }

  const leadId = `DET-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  const leadRecord = {
    id: leadId,
    submittedAt: new Date().toISOString(),
    source: "det-technology-website",
    fullName: sanitizeText(data.fullName),
    phone: normalizedPhone,
    email: sanitizeText(data.email),
    businessName: sanitizeText(data.businessName),
    service: data.service,
    budget: data.budget || "Not Specified",
    message: sanitizeText(data.message),
    consentGiven: data.consent,
    ipHash:
      clientIp !== "unknown"
        ? crypto.createHash("sha256").update(clientIp).digest("hex").slice(0, 16)
        : "unknown",
    userAgent: (req.headers.get("user-agent") || "unknown").slice(0, 200),
  };

  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.LEAD_WEBHOOK_SECRET?.trim();
  const requireWebhook = process.env.REQUIRE_LEAD_WEBHOOK === "true";

  if (webhookUrl) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        headers.Authorization = `Bearer ${webhookSecret}`;
      }
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(leadRecord),
        signal: controller.signal,
      });
      if (!webhookRes.ok) {
        throw new Error(`Webhook returned HTTP ${webhookRes.status}`);
      }
    } catch (error) {
      console.error("[DET Lead API] Webhook forwarding failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not deliver your enquiry right now. Please try again shortly, or reach us directly via Call or WhatsApp.",
        },
        { status: 502 },
      );
    } finally {
      clearTimeout(timeout);
    }
  } else {
    if (requireWebhook) {
      console.error(
        "[DET Lead API] REQUIRE_LEAD_WEBHOOK=true but LEAD_WEBHOOK_URL is not configured.",
      );
      return NextResponse.json(
        {
          ok: false,
          error:
            "The enquiry service is temporarily unavailable. Please reach out directly via Call or WhatsApp.",
        },
        { status: 503 },
      );
    }

    try {
      const configuredPath =
        process.env.LEAD_STORAGE_PATH?.trim() || "./data/leads.ndjson";
      const storagePath = path.isAbsolute(configuredPath)
        ? configuredPath
        : path.join(process.cwd(), configuredPath);
      await mkdir(path.dirname(storagePath), { recursive: true });
      await appendFile(storagePath, `${JSON.stringify(leadRecord)}\n`, {
        encoding: "utf8",
      });
    } catch (error) {
      console.error("[DET Lead API] Failed to persist lead record:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not save your enquiry right now. Please try again or reach us directly via Call or WhatsApp.",
        },
        { status: 503 },
      );
    }
  }

  const expiresAt = Date.now() + DEDUPE_WINDOW_MS;
  if (data.submissionId) {
    recentSubmissionIds.set(data.submissionId, { id: leadId, expiresAt });
  }
  recentFingerprints.set(fingerprint, { id: leadId, expiresAt });

  return NextResponse.json(
    {
      ok: true,
      id: leadId,
      message:
        "Thank you for contacting DET Technology! Your enquiry has been received. Our team will get in touch with you shortly.",
    },
    { status: 201 },
  );
}
