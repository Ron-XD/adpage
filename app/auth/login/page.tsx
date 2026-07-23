import type { Metadata } from "next";
import { cookies } from "next/headers";

import { i18n, normalizeLang } from "@/lib/i18n";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Iniciar sesion",
  description: "Accede a tu cuenta para gestionar postulaciones en JobPoint.",
};

export default async function LoginPage() {
  const cookieStore = await cookies();
  const lang = normalizeLang(cookieStore.get("lang")?.value);
  const t = i18n[lang];

  return (
    <main className="mx-auto w-full max-w-md px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight text-slate-900">{t.loginTitle}</h1>
      <LoginForm lang={lang} />
    </main>
  );
}
