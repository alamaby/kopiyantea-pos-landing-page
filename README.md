# KopiyanteaPOS Landing Page

Landing page resmi dan pusat dokumentasi legal Google Play Store untuk **KopiyanteaPOS** (`com.alamaby.kopiyantea_pos`), dirancang menggunakan Next.js App Router, TypeScript, Tailwind CSS v4, dan Phosphor Icons.

## Tech Stack

- **Framework:** Next.js 15 (App Router, React Server Components)
- **Styling:** Tailwind CSS v4 dengan design tokens dark-first (`#000000`, `#131209`, `#181818`, `#1F1F1F`, `#272727`, `#313131`) dan font `Manrope` + `Geist Mono`
- **Icons:** `@phosphor-icons/react`
- **Validation & Anti-Bot:** Zod + signed HMAC timestamp token + honeypot + per-IP sliding window rate limiter (`/api/feedback`)
- **Hosting:** Vercel (`https://kopiyantea-pos.alamaby.com`)

## Routes

### Bahasa Indonesia (Default)
- `/` — Landing page utama (Hero, Problem to Solution, Benefits, Tagline Reveal, How It Works, App Screens & Plans, FAQ, Final CTA)
- `/privacy` — Kebijakan Privasi
- `/terms` — Syarat dan Ketentuan
- `/account-deletion` — Panduan & Permintaan Penghapusan Akun
- `/feedback` — Formulir Masukan & Bantuan (forwarder Google Forms + fallback email)

### English
- `/en` — Main landing page
- `/en/privacy` — Privacy Policy
- `/en/terms` — Terms of Service
- `/en/account-deletion` — Account and Data Deletion
- `/en/feedback` — Feedback and Support

### Technical & SEO Routes
- `/api/feedback` — `GET` challenge token, `POST` validated submission to Google Forms
- `/sitemap.xml` — Bilingual sitemap (`id-ID` & `en-US` alternates)
- `/robots.txt` — Search engine directives
- `/opengraph-image` — Generated Open Graph preview (`1200x630`)

## URLs for Flutter `AppLinks` (`kopiyantea-pos`)

Setelah domain aktif di Vercel, isi `lib/core/config/app_constants.dart` pada repo `kopiyantea-pos`:

```dart
static const String privacyPolicy = 'https://kopiyantea-pos.alamaby.com/privacy';
static const String termsOfService = 'https://kopiyantea-pos.alamaby.com/terms';
static const String accountDeletion = 'https://kopiyantea-pos.alamaby.com/account-deletion';
static const String submitFeedback = 'https://kopiyantea-pos.alamaby.com/feedback';
```

## Setup Environment Variables (`.env.local` / Vercel)

Salin `.env.example` menjadi `.env.local` untuk pengembangan lokal, atau isi di **Vercel Project Settings -> Environment Variables**:

| Variable | Keterangan |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (`https://kopiyantea-pos.alamaby.com`) |
| `NEXT_PUBLIC_PLAY_STORE_URL` | URL listing Google Play (`https://play.google.com/store/apps/details?id=com.alamaby.kopiyantea_pos`) |
| `NEXT_PUBLIC_GOOGLE_FORM_PUBLIC_URL` | URL publik Google Form (`/viewform`) bila ingin menampilkan tombol buka form langsung |
| `GOOGLE_FORM_ACTION_URL` | Endpoint `https://docs.google.com/forms/d/e/<FORM_ID>/formResponse` |
| `GOOGLE_FORM_ENTRY_NAME` | Entry ID kolom Nama (`entry.<digits>`) |
| `GOOGLE_FORM_ENTRY_EMAIL` | Entry ID kolom Email (`entry.<digits>`) |
| `GOOGLE_FORM_ENTRY_CATEGORY` | Entry ID kolom Kategori (`entry.<digits>`) |
| `GOOGLE_FORM_ENTRY_MESSAGE` | Entry ID kolom Pesan (`entry.<digits>`) |
| `GOOGLE_FORM_ENTRY_LOCALE` | Opsional — Entry ID kolom Bahasa (`id` / `en`) |
| `FORM_SIGNING_SECRET` | Random secret minimal 32 karakter untuk signing token anti-bot |

### Cara Mendapatkan `formResponse` URL & `entry.*` ID dari Google Form

1. Buat Google Form dengan 5 pertanyaan Short Answer / Paragraph: **Name**, **Email**, **Category**, **Message**, **Locale** (opsional).
2. Klik menu tiga titik di kanan atas Google Form lalu pilih **Get pre-filled link** / **Dapatkan link yang telah diisi sebelumnya**.
3. Isi tiap kolom dengan teks penanda (mis. `TEST_NAME`, `TEST_EMAIL`) lalu klik **Get link**.
4. Salin parameter query dari link tersebut:
   - Ganti `/viewform?...` pada base URL menjadi `/formResponse` untuk `GOOGLE_FORM_ACTION_URL`.
   - Catat pasangan `entry.<angka>` untuk masing-masing variabel `GOOGLE_FORM_ENTRY_*`.
5. Pastikan Google Form disetel **tidak mewajibkan login Google** (*Limit to 1 response* dimatikan) agar server proxy dapat mengirim respons secara anonim.

## Local Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
