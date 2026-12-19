import Link from "next/link";

import { i18n, type Lang } from "@/lib/i18n";

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-7 sm:w-7" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.78 7.75L23 22h-6.1l-4.78-6.23L6.67 22H3.55l7.26-8.3L1 2h6.25l4.32 5.72L18.9 2Zm-1.07 18h1.69L6.3 3.9H4.5L17.83 20Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-7 sm:w-7" fill="currentColor" aria-hidden="true">
      <path d="M14.5 3c.2 1.7 1.2 3 2.8 3.6 1 .4 2 .5 3 .4v2.7c-1.4.1-2.8-.2-4.1-.8v6.6c0 2.9-2.3 5.2-5.2 5.2S5.8 18.4 5.8 15.5 8.1 10.3 11 10.3c.3 0 .7 0 1 .1V13a3 3 0 0 0-1-.2c-1.5 0-2.7 1.2-2.7 2.7S9.5 18.2 11 18.2s2.7-1.2 2.7-2.7V3h.8Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-7 sm:w-7" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.7-1.6h1.5V4.8c-.3 0-1.2-.1-2.3-.1-2.2 0-3.8 1.3-3.8 3.9V11H8v3h2.6v8h2.9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-7 sm:w-7" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.21 24 24 23.23 24 22.27V1.73C24 .77 23.21 0 22.22 0Z" />
    </svg>
  );
}

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = i18n[lang];

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-lg font-black text-white">JobPoint</p>
          <p className="mt-2 text-sm text-slate-400">{t.footerTagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">{t.legal}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/legal/privacy" className="hover:text-white">{t.privacyPolicies}</Link></li>
            <li><Link href="/legal/notice" className="hover:text-white">{t.legalNotice}</Link></li>
            <li><Link href="/legal/cookies" className="hover:text-white">{t.cookiePolicy}</Link></li>
            <li><Link href="/legal/terms" className="hover:text-white">{t.termsAndConditions}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">{t.contactAndSocial}</p>
          <ul className="mt-3 flex flex-row flex-nowrap items-center gap-2 text-sm">
            <li>
              <a href="https://x.com" aria-label="X / Twitter" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-black text-white shadow-sm transition hover:scale-105 sm:h-12 sm:w-12 sm:rounded-xl">
                <TwitterIcon />
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/jobpoint.24/" aria-label="Instagram" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#feda75] via-[#fa7e1e] via-35% to-[#d62976] text-white shadow-sm transition hover:scale-105 sm:h-12 sm:w-12 sm:rounded-xl">
                <InstagramIcon />
              </a>
            </li>
            <li>
              <a href="https://www.tiktok.com/@jobpoint360" aria-label="TikTok" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0f0f10] text-[#25f4ee] shadow-sm transition hover:scale-105 sm:h-12 sm:w-12 sm:rounded-xl">
                <TikTokIcon />
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/profile.php?id=100087555137129" aria-label="Facebook" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#1877f2] text-white shadow-sm transition hover:scale-105 sm:h-12 sm:w-12 sm:rounded-xl">
                <FacebookIcon />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com" aria-label="LinkedIn" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0a66c2] text-white shadow-sm transition hover:scale-105 sm:h-12 sm:w-12 sm:rounded-xl">
                <LinkedInIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">© 2026 JobPoint. {t.rights}</p>
    </footer>
  );
}
