"use client";
import { useEffect, useState } from "react";
import { READING_MODES, type ReadingMode } from "@/lib/sections";

export type RenderedSection = { slug: string; heading: string; modes: string[]; content: React.ReactNode };

/** Reading-mode switcher: one article, three audiences. Sections are tagged by audience in lib/sections.ts. */
export default function ArticleView({ sections }: { sections: RenderedSection[] }) {
  const [mode, setMode] = useState<ReadingMode>("full");
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("mode") as ReadingMode | null;
    let stored: string | null = null;
    try { stored = localStorage.getItem("atlas-reading-mode"); } catch {}
    const m = fromUrl ?? (stored as ReadingMode | null);
    if (m && READING_MODES.some((x) => x.id === m)) setMode(m);
  }, []);
  const choose = (m: ReadingMode) => {
    setMode(m);
    try { localStorage.setItem("atlas-reading-mode", m); } catch {}
    const url = new URL(window.location.href);
    if (m === "full") url.searchParams.delete("mode"); else url.searchParams.set("mode", m);
    window.history.replaceState(null, "", url);
  };
  const visible = sections.filter((s) => mode === "full" || s.modes.includes(mode));
  return (
    <div>
      <div className="card mb-5 !p-3" role="group" aria-label="Reading mode">
        <div className="flex flex-wrap items-center gap-2">
          <span className="label mr-1">Reading mode</span>
          {READING_MODES.map((m) => (
            <button key={m.id} type="button" className="btn" aria-pressed={mode === m.id} onClick={() => choose(m.id)} title={m.description} data-testid={`mode-${m.id}`}>{m.label}</button>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted" aria-live="polite">
          {READING_MODES.find((m) => m.id === mode)?.description}. Showing {visible.filter((s) => s.heading).length} of {sections.filter((s) => s.heading).length} sections.
        </p>
      </div>
      <nav aria-label="In this article" className="mb-5 text-sm">
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {visible.filter((s) => s.heading).map((s) => <li key={s.slug}><a className="link" href={`#${s.slug}`}>{s.heading}</a></li>)}
        </ul>
      </nav>
      <article data-testid="article">
        {visible.map((s) => (
          <section key={s.slug} id={s.slug} className="mb-6">
            {s.heading && <h2 className="h2 mb-1">{s.heading}</h2>}
            {s.content}
          </section>
        ))}
      </article>
    </div>
  );
}
