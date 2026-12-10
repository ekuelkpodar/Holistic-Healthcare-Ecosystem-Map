"use client";
import { useEffect, useState } from "react";

export default function EcosystemTabs({ tabs }: { tabs: { id: string; label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0].id);
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("view");
    if (v && tabs.some((t) => t.id === v)) setActive(v);
  }, [tabs]);
  const choose = (id: string) => {
    setActive(id);
    const url = new URL(window.location.href); url.searchParams.set("view", id); window.history.replaceState(null, "", url);
  };
  return (
    <div>
      <div role="tablist" aria-label="Ecosystem views" className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t) => (<button key={t.id} role="tab" type="button" id={`tab-${t.id}`} aria-selected={active === t.id} aria-controls={`panel-${t.id}`} className="btn" onClick={() => choose(t.id)} data-testid={`tab-${t.id}`}>{t.label}</button>))}
      </div>
      {tabs.map((t) => (<div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== t.id}>{active === t.id ? t.content : null}</div>))}
    </div>
  );
}
