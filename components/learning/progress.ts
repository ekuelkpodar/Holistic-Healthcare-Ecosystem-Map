"use client";
import { useCallback, useEffect, useState } from "react";

/** Local-only learning progress (localStorage). Nothing leaves the browser. */
const KEY = "atlas.learning.progress.v1";
type Store = Record<string, string[]>; // pathId -> completed module ids

function read(): Store { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "{}"); return v && typeof v === "object" ? v : {}; } catch { return {}; } }

export function useProgress() {
  const [store, setStore] = useState<Store>({});
  const [ready, setReady] = useState(false);
  useEffect(() => { setStore(read()); setReady(true); const on = () => setStore(read()); window.addEventListener("storage", on); window.addEventListener("atlas-progress", on); return () => { window.removeEventListener("storage", on); window.removeEventListener("atlas-progress", on); }; }, []);
  const write = (s: Store) => { setStore(s); try { localStorage.setItem(KEY, JSON.stringify(s)); window.dispatchEvent(new Event("atlas-progress")); } catch { /* storage unavailable: progress stays in memory */ } };
  const toggle = useCallback((pathId: string, moduleId: string, force?: boolean) => {
    const s = read(); const cur = new Set(s[pathId] ?? []);
    const on = force ?? !cur.has(moduleId);
    if (on) cur.add(moduleId); else cur.delete(moduleId);
    write({ ...s, [pathId]: Array.from(cur) });
  }, []);
  const reset = useCallback((pathId: string) => { const s = read(); delete s[pathId]; write({ ...s }); }, []);
  return { store, ready, toggle, reset };
}
