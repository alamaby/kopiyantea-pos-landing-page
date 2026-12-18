import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z
    .string()
    .url()
    .default("https://kopiyantea-pos.alamaby.com"),
  NEXT_PUBLIC_PLAY_STORE_URL: z
    .string()
    .url()
    .default(
      "https://play.google.com/store/apps/details?id=com.alamaby.kopiyantea_pos"
    ),
  NEXT_PUBLIC_GOOGLE_FORM_PUBLIC_URL: z.string().optional(),
});

const serverEnvSchema = z.object({
  GOOGLE_FORM_ACTION_URL: z.string().optional(),
  GOOGLE_FORM_ENTRY_NAME: z.string().optional(),
  GOOGLE_FORM_ENTRY_EMAIL: z.string().optional(),
  GOOGLE_FORM_ENTRY_CATEGORY: z.string().optional(),
  GOOGLE_FORM_ENTRY_MESSAGE: z.string().optional(),
  GOOGLE_FORM_ENTRY_LOCALE: z.string().optional(),
  FORM_SIGNING_SECRET: z.string().optional(),
});

function isPlaceholder(value: string | undefined): boolean {
  if (!value) return true;
  const normalized = value.trim().toLowerCase();
  return (
    normalized.length === 0 ||
    normalized.includes("placeholder") ||
    normalized.includes("replace-with")
  );
}

const parsedPublic = publicEnvSchema.safeParse({
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL || "https://kopiyantea-pos.alamaby.com",
  NEXT_PUBLIC_PLAY_STORE_URL:
    process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
    "https://play.google.com/store/apps/details?id=com.alamaby.kopiyantea_pos",
  NEXT_PUBLIC_GOOGLE_FORM_PUBLIC_URL:
    process.env.NEXT_PUBLIC_GOOGLE_FORM_PUBLIC_URL,
});

export const publicEnv = parsedPublic.success
  ? parsedPublic.data
  : {
      NEXT_PUBLIC_SITE_URL: "https://kopiyantea-pos.alamaby.com",
      NEXT_PUBLIC_PLAY_STORE_URL:
        "https://play.google.com/store/apps/details?id=com.alamaby.kopiyantea_pos",
      NEXT_PUBLIC_GOOGLE_FORM_PUBLIC_URL: undefined,
    };

export const SUPPORT_EMAIL = "alam.aby.b@gmail.com";
export const APP_PACKAGE_ID = "com.alamaby.kopiyantea_pos";

export function getPublicGoogleFormUrl(): string | null {
  const url = publicEnv.NEXT_PUBLIC_GOOGLE_FORM_PUBLIC_URL;
  if (isPlaceholder(url)) return null;
  try {
    const parsed = new URL(url!);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export interface GoogleFormServerConfig {
  actionUrl: string;
  entryName: string;
  entryEmail: string;
  entryCategory: string;
  entryMessage: string;
  entryLocale?: string;
}

export function getServerGoogleFormConfig(): GoogleFormServerConfig | null {
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) return null;

  const {
    GOOGLE_FORM_ACTION_URL,
    GOOGLE_FORM_ENTRY_NAME,
    GOOGLE_FORM_ENTRY_EMAIL,
    GOOGLE_FORM_ENTRY_CATEGORY,
    GOOGLE_FORM_ENTRY_MESSAGE,
    GOOGLE_FORM_ENTRY_LOCALE,
  } = parsed.data;

  if (
    isPlaceholder(GOOGLE_FORM_ACTION_URL) ||
    isPlaceholder(GOOGLE_FORM_ENTRY_NAME) ||
    isPlaceholder(GOOGLE_FORM_ENTRY_EMAIL) ||
    isPlaceholder(GOOGLE_FORM_ENTRY_CATEGORY) ||
    isPlaceholder(GOOGLE_FORM_ENTRY_MESSAGE)
  ) {
    return null;
  }

  try {
    const parsedUrl = new URL(GOOGLE_FORM_ACTION_URL!);
    // Security rule: restrict forwarding strictly to Google Forms HTTPS host
    // so server-side fetch can never be abused as an SSRF relay.
    if (
      parsedUrl.protocol !== "https:" ||
      parsedUrl.hostname !== "docs.google.com"
    ) {
      return null;
    }

    return {
      actionUrl: parsedUrl.toString(),
      entryName: GOOGLE_FORM_ENTRY_NAME!.trim(),
      entryEmail: GOOGLE_FORM_ENTRY_EMAIL!.trim(),
      entryCategory: GOOGLE_FORM_ENTRY_CATEGORY!.trim(),
      entryMessage: GOOGLE_FORM_ENTRY_MESSAGE!.trim(),
      entryLocale: isPlaceholder(GOOGLE_FORM_ENTRY_LOCALE)
        ? undefined
        : GOOGLE_FORM_ENTRY_LOCALE!.trim(),
    };
  } catch {
    return null;
  }
}

export function getFormSigningSecret(): string {
  const secret = process.env.FORM_SIGNING_SECRET;
  if (!isPlaceholder(secret) && secret!.length >= 16) {
    return secret!;
  }
  // Ephemeral deterministic fallback for local build/preview only.
  return "kopiyantea-pos-local-preview-token-key";
}
