"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Home, Orbit, BookOpen, Cpu, Dna, Stethoscope, Activity, Database, Banknote, Users, Building2, Workflow, Lightbulb, Share2, FileJson, Scale, Library, FlaskConical, Layers, Zap, LineChart, GraduationCap, BookA, MessageSquare, ClipboardCheck, Info, Circle, Sun, Moon, Search, Menu } from "lucide-react";
const Icons = { Home, Orbit, BookOpen, Cpu, Dna, Stethoscope, Activity, Database, Banknote, Users, Building2, Workflow, Lightbulb, Share2, FileJson, Scale, Library, FlaskConical, Layers, Zap, LineChart, GraduationCap, BookA, MessageSquare, ClipboardCheck, Info, Circle, Sun, Moon, Search, Menu };
import { NAV } from "@/lib/nav";

type IconName = keyof typeof Icons;
function Icon({ name, className }: { name: string; className?: string }) {
  const C = (Icons[name as IconName] ?? Icons.Circle) as React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  return <C className={className} aria-hidden />;
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);
  useEffect(() => { setTheme((document.documentElement.dataset.theme as "light" | "dark") ?? "light"); }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("atlas-theme", next); } catch {}
    setTheme(next);
  };
  return (
    <button type="button" className="btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} data-testid="theme-toggle">
      {theme === "dark" ? <Icons.Sun className="h-4 w-4" aria-hidden /> : <Icons.Moon className="h-4 w-4" aria-hidden />}
      <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}

function SearchBox() {
  const router = useRouter();
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); ref.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <form role="search" aria-label="Site search" className="relative flex-1 max-w-md" onSubmit={(e) => { e.preventDefault(); const q = ref.current?.value.trim(); if (q) router.push(`/search?q=${encodeURIComponent(q)}`); }}>
      <Icons.Search className="pointer-events-none absolute left-2.5 top-2 h-4 w-4 text-muted" aria-hidden />
      <input ref={ref} name="q" type="search" aria-label="Search the atlas" placeholder="Search the atlas…  ( / )" className="input w-full pl-8" data-testid="global-search" />
    </form>
  );
}

function Breadcrumbs() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return null;
  const label = (s: string) => decodeURIComponent(s).replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link href="/" className="hover:text-accent">Atlas</Link></li>
        {parts.map((p, i) => {
          const href = "/" + parts.slice(0, i + 1).join("/");
          const last = i === parts.length - 1;
          // "/ecosystem/systems" has no index page; link it to the ecosystem map.
          const target = href === "/ecosystem/systems" ? "/ecosystem" : href;
          return (
            <li key={href} className="flex items-center gap-1">
              <span aria-hidden>/</span>
              {last ? <span aria-current="page" className="text-fg">{label(p)}</span> : <Link href={target} className="hover:text-accent">{label(p)}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  const sidebar = (
    <nav aria-label="Primary" className="flex h-full flex-col overflow-y-auto bg-sidebar px-3 py-4 text-sidebar-fg">
      <Link href="/" className="mb-4 flex items-center gap-2 px-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-500/20 text-teal-300"><Icons.Orbit className="h-5 w-5" aria-hidden /></span>
        <span className="leading-tight"><span className="block text-sm font-semibold text-white">Healthcare Ecosystem</span><span className="block text-xs text-sidebar-muted">Atlas</span></span>
      </Link>
      {NAV.map((g) => (
        <div key={g.title} className="mb-3">
          <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">{g.title}</p>
          <ul>
            {g.items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} aria-current={active(it.href) ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm ${active(it.href) ? "bg-teal-500/20 font-semibold text-white" : "text-sidebar-fg hover:bg-white/10"}`}>
                  <Icon name={it.icon} className="h-4 w-4 shrink-0" />{it.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-auto px-2 pt-4 text-[11px] leading-snug text-sidebar-muted">Educational resource. Not medical, legal or investment advice.</p>
    </nav>
  );

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg">Skip to content</a>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button className="absolute inset-0 bg-black/50" aria-label="Close menu" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw]">{sidebar}</div>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-bg/90 px-4 py-2.5 backdrop-blur">
          <button type="button" className="btn lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation menu" data-testid="menu-button"><Icons.Menu className="h-4 w-4" aria-hidden /></button>
          <SearchBox />
          <div className="ml-auto flex items-center gap-2"><ThemeToggle /></div>
        </header>
        <main id="main" className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-4"><Breadcrumbs /></div>
          {children}
        </main>
        <footer className="border-t border-border px-6 py-6 text-sm text-muted">
          <p>Healthcare Ecosystem Atlas — an educational resource. It is not a medical device, an EHR, a clinical decision system, legal advice or a substitute for professional healthcare advice. All examples are synthetic. Content is AI-drafted and carries review and verification status; see <Link href="/methodology" className="link">Methodology</Link>.</p>
        </footer>
      </div>
    </div>
  );
}
