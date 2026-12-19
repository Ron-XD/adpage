"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";

import { i18n, type Lang } from "@/lib/i18n";
import { jobSubcategoryLinks } from "@/lib/job-subcategories";

type ChatResult = {
  slug: string;
  title: string;
  company: string;
  location: string;
  summary: string;
};

type Message = {
  role: "user" | "bot";
  text: string;
  results?: ChatResult[];
};

interface JobChatbotProps {
  lang: Lang;
}

export function JobChatbot({ lang }: JobChatbotProps) {
  const t = i18n[lang];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: t.chatbotWelcome,
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleOutsidePointerDown(event: PointerEvent) {
      if (
        window.matchMedia("(min-width: 768px)").matches &&
        event.target instanceof Node &&
        !chatbotRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointerDown, true);
    return () => document.removeEventListener("pointerdown", handleOutsidePointerDown, true);
  }, [open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = query.trim();
    if (!text || loading) {
      return;
    }

    setQuery("");
    await searchJobs(text);
  }

  async function searchJobs(text: string, subcategory?: string) {
    if (loading) {
      return;
    }

    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const params = new URLSearchParams({ lang });
      if (subcategory) {
        params.set("subcategory", subcategory);
      } else {
        params.set("q", text);
      }

      const response = await fetch(`/api/jobs/search?${params.toString()}`);
      if (!response.ok) {
        throw new Error(`Job search failed with status ${response.status}`);
      }

      const payload = (await response.json()) as { results: ChatResult[]; total: number };

      if (payload.results.length) {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: `${t.chatbotFound} ${payload.total} ${t.resultsSuffix} ${t.chatbotFor} "${text}".`,
            results: payload.results,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: `${t.chatbotNoResults}: "${text}". ${t.chatbotTryWords}`,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: t.chatbotError,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open ? (
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] bg-transparent md:hidden"
          aria-label={t.chatbotCloseOutside}
        />
      ) : null}
      <div ref={chatbotRef} className="fixed bottom-3 right-3 z-[70] md:bottom-5 md:right-5">
        {open ? (
          <div className="flex max-h-[35dvh] w-[min(86vw,24rem)] flex-col overflow-hidden rounded-xl border border-[#fa7e1e] bg-white shadow-2xl md:max-h-none md:w-[92vw] md:max-w-sm">
            <div className="flex shrink-0 items-center justify-between bg-[#1a8fbc] px-3 py-2 text-white">
              <p className="text-sm font-bold">{t.chatbotTitle}</p>
              <button type="button" onClick={() => setOpen(false)} className="text-lg leading-none" aria-label={t.chatbotClose}>
                ×
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3 md:max-h-[70vh] md:flex-none">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`}>
                  {index === 0 && message.role === "bot" ? (
                    <div className="mr-8 rounded-lg bg-white px-3 py-2 text-sm text-slate-700">
                      <p className="font-bold text-slate-900">{message.text}</p>
                      <ul className="mt-2 grid grid-cols-2 gap-2">
                        {jobSubcategoryLinks.map((link) => (
                          <li key={link.href}>
                            <button
                              type="button"
                              onClick={() => void searchJobs(lang === "en" ? link.en : link.es, link.subcategory)}
                              disabled={loading}
                              className="block w-full rounded-md bg-[#1a8fbc] px-2 py-2 text-center text-xs font-bold text-white transition hover:bg-[#11779d] disabled:cursor-wait disabled:opacity-60"
                            >
                              {lang === "en" ? link.en : link.es}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p
                      className={`rounded-lg px-3 py-2 text-sm ${
                        message.role === "user" ? "ml-8 bg-[#1a8fbc] text-white" : "mr-8 bg-white text-slate-700"
                      }`}
                    >
                      {message.text}
                    </p>
                  )}

                  {message.results?.length ? (
                    <ul className="mt-2 space-y-2">
                      {message.results.map((result) => (
                        <li key={result.slug} className="rounded-lg border border-slate-200 bg-white p-2">
                          <p className="text-sm font-bold text-slate-900">{result.title}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {result.location ? `${result.company} - ${result.location}` : result.company}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-600">{result.summary}</p>
                          <Link
                            href={`/jobs/${result.slug}`}
                            aria-label={`${t.chatbotGoToJob}: ${result.title}`}
                            className="mt-2 inline-flex rounded-md bg-[#1a8fbc] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#11779d]"
                          >
                            {t.chatbotGoToJob}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}

              {loading ? <p className="text-xs text-slate-500">{t.chatbotSearching}</p> : null}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="flex shrink-0 gap-2 border-t border-slate-200 p-2 md:p-3">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.chatbotInput}
                className="h-10 flex-1 rounded-md border border-slate-300 px-3 text-sm outline-none"
              />
              <button type="submit" className="rounded-md bg-[#1a8fbc] px-3 text-sm font-bold text-white disabled:opacity-60" disabled={loading}>
                {t.chatbotSend}
              </button>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full bg-[#1a8fbc] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#11779d]"
          >
            {t.chatbotOpen}
          </button>
        )}
      </div>
    </>
  );
}
