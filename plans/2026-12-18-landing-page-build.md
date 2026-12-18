# KopiyanteaPOS Landing Page Plan

Created: 2026-12-18 21:30:00

## Objective
Membangun landing page resmi KopiyanteaPOS (bilingual `id` dan `en`, dark-first, deploy ke Vercel pada domain `https://kopiyantea-pos.alamaby.com`) menggunakan skill `landing-page-design`, sekaligus menyediakan 4 halaman legal/dukungan wajib Google Play Store (`/privacy`, `/terms`, `/account-deletion`, `/feedback`) dan integrasi Google Forms dengan proteksi anti-bot first-party.

## Scope
- Scaffold proyek Next.js (App Router, RSC, TypeScript, Tailwind CSS v4, `@phosphor-icons/react`, `zod`) di repo sibling `kopiyantea-pos-landing-page`.
- Sistem visual ketat Part B (`Manrope` + `Geist Mono`, skala tipografi Tailwind dengan named text styles, spacing token B2, nested radius B3, dark mode palette B4 tanpa gradient latar, hero text gradient B5, Phosphor icons B6, motion curve B7, tagline reveal B11).
- Konten bilingual (`id` di `/`, `en` di `/en`) tanpa tanda hubung pada copy, tanpa blok testimoni fiktif, 1 primary CTA ("Unduh di Google Play" / "Download on Google Play").
- 4 halaman wajib Play Store: `/privacy`, `/terms`, `/account-deletion`, `/feedback` (plus versi `/en/*`), terhubung ke `alam.aby.b@gmail.com` dan Google Forms API proxy dengan proteksi anti-bot first-party.
- Ship requirements: custom 404, favicon bermerk, dynamic `opengraph-image`, `sitemap.ts`, `robots.ts`, `FAQPage` & `SoftwareApplication` JSON-LD, validasi env, dan pemeriksaan responsif 390px.

## Milestones
1. **Milestone 1 — Foundation & Tokens:** Scaffold Next.js, salin aset resmi, konfigurasi `globals.css` (B1–B7 tokens), validasi env (`src/lib/env.ts`), dan kamus bilingual (`src/lib/i18n/`).
2. **Milestone 2 — Landing Page Sections (A6 Build Order):** Floating Nav, Hero, Problem-to-Solution, Benefits, Tagline Reveal (B11), How It Works, Product Proof & Transparent Plans, FAQ, Risk Reversal & Final CTA, Footer.
3. **Milestone 3 — Play Store Legal, Feedback API & Verification:** Halaman `/privacy`, `/terms`, `/account-deletion`, `/feedback`, endpoint `/api/feedback` (Zod + anti-bot + Google Forms forwarder), 404, SEO/AEO metadata, dan build verification.

## Tasks
- [x] Salin logo dan 4 screenshot aplikasi nyata dari repo utama
- [x] Inisialisasi konfigurasi Next.js, TypeScript, Tailwind CSS v4, dan dependensi
- [x] Buat sistem token visual Part B (`globals.css`) dan komponen motion/scroll reveal (`B7`, `B11`)
- [x] Susun kamus bilingual `id` dan `en` bebas tanda hubung & bebas klaim fiktif
- [x] Bangun section landing page mengikuti urutan A6 (Hero → Benefits → Tagline Reveal → How It Works → Product Proof & Plans → FAQ → Final CTA)
- [x] Bangun halaman `/privacy`, `/terms`, `/account-deletion`, `/feedback` (ID & EN) + `/api/feedback` (Google Form + anti-bot)
- [x] Lengkapi SEO/AEO (`sitemap`, `robots`, `opengraph-image`, JSON-LD) dan halaman 404 bermerk
- [x] Verifikasi `npm run build` dan audit kepatuhan checklist skill

## Risks
- **Google Play Store URL belum live:** Tautan CTA utama diarahkan ke `https://play.google.com/store/apps/details?id=com.alamaby.kopiyantea_pos` (dapat di-override via `NEXT_PUBLIC_PLAY_STORE_URL`); halaman Play Store baru tampil publik setelah track Production aktif.
- **Konfigurasi Google Form IDs:** Integrasi pengiriman otomatis ke Google Form membutuhkan `GOOGLE_FORM_ACTION_URL` dan entry IDs di environment Vercel; tanpa env tersebut, `/api/feedback` otomatis fallback menampilkan tautan email `alam.aby.b@gmail.com` dan/atau tautan Google Form langsung tanpa crash.
- **Aturan tanpa tanda hubung pada Bahasa Indonesia:** Seluruh teks UI & copy ditulis ulang agar alami tanpa `-`; perlu dijaga saat penyuntingan konten berikutnya.

## Progress Log
- 2026-12-18 21:30:00 — Plan dibuat setelah konfirmasi 6 poin intake user (CTA Google Play, Vercel `kopiyantea-pos.alamaby.com`, bilingual ID/EN, dark-first, kontak `alam.aby.b@gmail.com` + Google Form, tanpa blok testimoni).
- 2026-12-19 04:58:00 — Seluruh 5 route `/en/*`, `not-found.tsx`, `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, dan `README.md` selesai dibuat. Audit copy i18n (`id.ts` & `en.ts`) lulus (`hyphens: 0`, `banned: 0`), `npm run typecheck` dan `npm run build` lulus (exit code 0, 18/18 static pages generated).

## Notes
- Setelah deploy ke Vercel, jangan lupa mengisi `AppLinks.privacyPolicy`, `AppLinks.termsOfService`, `AppLinks.accountDeletion`, dan `AppLinks.submitFeedback` pada `kopiyantea-pos/lib/core/config/app_constants.dart`.
