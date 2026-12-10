import { splitSections } from "@/lib/sections";
import { Markdown } from "./Markdown";
import type { RenderedSection } from "./ArticleView";

export function renderSections(body: string, map: Parameters<typeof splitSections>[1], refNumbers: Map<string, number>): RenderedSection[] {
  return splitSections(body, map).map((s) => ({
    slug: s.slug, heading: s.heading, modes: s.modes, content: <Markdown body={s.body} refNumbers={refNumbers} />,
  }));
}

export function TwoCol({ children, aside }: { children: React.ReactNode; aside: React.ReactNode }) {
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">{children}</div>
      <aside aria-label="Context" className="space-y-4 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto">{aside}</aside>
    </div>
  );
}

export function AsideBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (<div className="card !p-4"><h2 className="label mb-2">{title}</h2>{children}</div>);
}
