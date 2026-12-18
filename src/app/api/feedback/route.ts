import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createFormChallengeToken,
  verifyFormChallengeToken,
} from "@/lib/antibot";
import { getServerGoogleFormConfig } from "@/lib/env";

const feedbackPayloadSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(160),
  category: z.enum(["bug", "feature", "printer", "account", "other"]),
  message: z.string().trim().min(12).max(2000),
  locale: z.enum(["id", "en"]).default("id"),
  website: z.string().optional().default(""),
  challengeToken: z.string().min(10).max(256),
});

// Best-effort in-memory sliding window rate limiter per client IP to deter
// automated flooding of the Google Forms proxy without external dependencies.
const RATE_WINDOW_MS = 1000 * 60 * 10; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function GET() {
  const token = createFormChallengeToken();
  return NextResponse.json(
    { token },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { ok: false, code: "rate_limited" },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_json" },
      { status: 400 }
    );
  }

  const parsed = feedbackPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: "validation_failed" },
      { status: 400 }
    );
  }

  const { name, email, category, message, locale, website, challengeToken } =
    parsed.data;

  // Business rule (anti-bot): Honeypot field filled by automated bots is
  // silently accepted as success so bots cannot probe or adapt to rejection.
  if (website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const verification = verifyFormChallengeToken(challengeToken);
  if (!verification.ok) {
    return NextResponse.json(
      {
        ok: false,
        code: verification.reason === "too_fast" ? "too_fast" : "invalid_token",
      },
      { status: 400 }
    );
  }

  const googleForm = getServerGoogleFormConfig();
  if (!googleForm) {
    return NextResponse.json(
      { ok: false, code: "not_configured" },
      { status: 503 }
    );
  }

  const formData = new URLSearchParams();
  formData.set(googleForm.entryName, name);
  formData.set(googleForm.entryEmail, email);
  formData.set(googleForm.entryCategory, category);
  formData.set(googleForm.entryMessage, message);
  if (googleForm.entryLocale) {
    formData.set(googleForm.entryLocale, locale);
  }

  try {
    const upstream = await fetch(googleForm.actionUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: formData.toString(),
      redirect: "manual",
    });

    // Google Forms formResponse returns 200 or 302 on accepted submission.
    if (upstream.status >= 200 && upstream.status < 400) {
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json(
      { ok: false, code: "upstream_failed" },
      { status: 502 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, code: "upstream_failed" },
      { status: 502 }
    );
  }
}
