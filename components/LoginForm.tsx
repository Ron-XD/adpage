"use client";

import React from "react";
import { clearVisitedLinks } from "@/lib/visitedLinks";
import { i18n, type Lang, normalizeLang } from "@/lib/i18n";

interface Props {
  lang: Lang;
}

export default function LoginForm({ lang }: Props) {
  const t = i18n[lang];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // clear visited links before submitting/login
    clearVisitedLinks();
    // allow native submit to continue
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <input name="email" type="email" placeholder={t.email} className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm" />
      <input name="password" type="password" placeholder={t.password} className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm" />
      <button className="h-11 w-full rounded-xl bg-slate-900 text-sm font-semibold text-white">{t.signIn}</button>
    </form>
  );
}
