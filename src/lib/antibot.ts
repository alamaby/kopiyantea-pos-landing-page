import crypto from "crypto";
import { getFormSigningSecret } from "./env";

// First-party anti-bot rules:
// - Minimum fill duration prevents automated instant form-post bots while
//   never interrupting human visitors who type even a short message.
// - Maximum token age prevents stale replay submissions.
const MIN_FILL_MS = 2500;
const MAX_TOKEN_AGE_MS = 1000 * 60 * 60 * 2; // 2 hours

export function createFormChallengeToken(): string {
  const issuedAt = Date.now().toString();
  const nonce = crypto.randomBytes(8).toString("hex");
  const payload = `${issuedAt}.${nonce}`;
  const signature = crypto
    .createHmac("sha256", getFormSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${signature}`;
}

export interface ChallengeVerification {
  ok: boolean;
  reason?: "invalid" | "too_fast" | "expired";
}

export function verifyFormChallengeToken(token: string): ChallengeVerification {
  const parts = token.split(".");
  if (parts.length !== 3) {
    return { ok: false, reason: "invalid" };
  }

  const [issuedAtRaw, nonce, providedSignature] = parts;
  const issuedAt = Number(issuedAtRaw);
  if (!Number.isFinite(issuedAt) || !nonce || !providedSignature) {
    return { ok: false, reason: "invalid" };
  }

  const payload = `${issuedAtRaw}.${nonce}`;
  const expectedSignature = crypto
    .createHmac("sha256", getFormSigningSecret())
    .update(payload)
    .digest("hex");

  const providedBuf = Buffer.from(providedSignature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { ok: false, reason: "invalid" };
  }

  const elapsed = Date.now() - issuedAt;
  if (elapsed < MIN_FILL_MS) {
    return { ok: false, reason: "too_fast" };
  }

  if (elapsed > MAX_TOKEN_AGE_MS) {
    return { ok: false, reason: "expired" };
  }

  return { ok: true };
}
