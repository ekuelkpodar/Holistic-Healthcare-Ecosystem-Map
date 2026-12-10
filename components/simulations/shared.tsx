"use client";

import { useCallback, useId, useMemo, useState } from "react";
import {
  CartesianGrid, Legend, Line, LineChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { RotateCcw } from "lucide-react";

/* ---------- formatting (fixed locale so server and client render identically) ---------- */

export function fmt(value: number, digits = 0): string {
  if (!Number.isFinite(value)) return "–";
  return value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
export function fmtCompact(value: number): string {
  if (!Number.isFinite(value)) return "–";
  const abs = Math.abs(value);
  if (abs >= 1e9) return `${(value / 1e9).toFixed(1)}B`;
  if (abs >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
  if (abs >= 1e4) return `${(value / 1e3).toFixed(0)}k`;
  if (abs >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
  return Number.isInteger(value) ? String(value) : value.toFixed(abs < 10 ? 2 : 1);
}

/* ---------- state helpers ---------- */

/** Parameter state with a typed setter and a reset to defaults. */
export function useSimParams<P extends object>(defaults: P) {
  const [params, setParams] = useState<P>(defaults);
  const set = useCallback(<K extends keyof P>(key: K, value: P[K]) => setParams((prev) => ({ ...prev, [key]: value })), []);
  /** Loosely typed setter for numeric fields rendered from a FieldSpec list. */
  const setNumber = useCallback((key: string, value: number) => setParams((prev) => ({ ...prev, [key]: value })), []);
  const reset = useCallback(() => setParams(defaults), [defaults]);
  return { params, set, setNumber, reset, setParams };
}

/**
 * Runs a pure model. Controls already keep values in range, but if validation still fails the
 * defaults are used and the error is surfaced rather than crashing the page.
 */
export function useModel<P, R>(run: (p: P) => R, params: P, defaults: P): { result: R; error: string | null } {
  return useMemo(() => {
    try {
      return { result: run(params), error: null };
    } catch {
      return { result: run(defaults), error: "One or more inputs are outside the allowed range; showing the default scenario instead." };
    }
  }, [run, params, defaults]);
}

/* ---------- controls ---------- */

export interface FieldSpec<K extends string = string> {
  key: K;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
  help?: string;
}

export function NumberControl({
  label, value, min, max, step, unit, help, onChange, disabled,
}: Omit<FieldSpec, "key"> & { value: number; onChange: (v: number) => void; disabled?: boolean }) {
  const id = useId();
  const integer = Number.isInteger(step);
  // While the number box is focused we keep the raw text so partial entries ("0.", "") are not fought.
  const [draft, setDraft] = useState<string | null>(null);
  const parsed = draft === null ? value : Number(draft);
  const invalid = draft !== null && (draft.trim() === "" || !Number.isFinite(parsed) || parsed < min || parsed > max || (integer && !Number.isInteger(parsed)));

  const commit = (text: string) => {
    setDraft(text);
    const v = Number(text);
    if (text.trim() !== "" && Number.isFinite(v) && v >= min && v <= max && (!integer || Number.isInteger(v))) onChange(v);
  };

  return (
    <div className={disabled ? "opacity-50" : undefined}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={`${id}-num`} className="text-sm font-medium text-fg">{label}</label>
        <span className="flex items-center gap-1">
          <input
            id={`${id}-num`}
            type="number"
            inputMode={integer ? "numeric" : "decimal"}
            className="input w-24 px-2 py-1 text-right font-mono"
            min={min} max={max} step={step}
            value={draft ?? String(value)}
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={`${id}-hint`}
            onChange={(e) => commit(e.target.value)}
            onBlur={() => setDraft(null)}
          />
          {unit && <span className="w-14 text-xs text-muted">{unit}</span>}
        </span>
      </div>
      <input
        type="range"
        className="mt-1 w-full accent-[var(--accent)]"
        min={min} max={max} step={step}
        value={value}
        disabled={disabled}
        aria-label={`${label} slider`}
        aria-valuetext={`${value}${unit ? ` ${unit}` : ""}`}
        onChange={(e) => { setDraft(null); onChange(Number(e.target.value)); }}
      />
      <p id={`${id}-hint`} className={`text-xs ${invalid ? "font-medium text-fg" : "text-muted"}`}>
        {invalid ? `Enter ${integer ? "a whole number" : "a number"} from ${min} to ${max}. Using ${value}.` : (help ?? `Range ${min}–${max}`)}
      </p>
    </div>
  );
}

/** Renders a list of numeric fields bound to a params object. */
export function Fields({
  fields, params, onChange, disabledKeys,
}: {
  fields: FieldSpec[];
  params: object;
  onChange: (key: string, value: number) => void;
  disabledKeys?: string[];
}) {
  const values = params as Record<string, unknown>;
  return (
    <>
      {fields.map((f) => (
        <NumberControl
          key={f.key} label={f.label} min={f.min} max={f.max} step={f.step} unit={f.unit} help={f.help}
          value={values[f.key] as number}
          disabled={disabledKeys?.includes(f.key)}
          onChange={(v) => onChange(f.key, v)}
        />
      ))}
    </>
  );
}

/** Two-column simulation layout: controls (stacked first on mobile) and results. */
export function SimLayout({
  title, onReset, controls, children, error,
}: { title: string; onReset: () => void; controls: React.ReactNode; children: React.ReactNode; error?: string | null }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)]">
      <form className="card h-fit space-y-4" aria-label={`${title} inputs`} onSubmit={(e) => e.preventDefault()}>
        <div className="flex items-center justify-between gap-2">
          <h2 className="h3">Inputs</h2>
          <button type="button" className="btn" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
          </button>
        </div>
        {controls}
        <p className="text-xs text-muted">Results update as you change inputs. All values are synthetic.</p>
      </form>
      <div className="min-w-0 space-y-4">
        {error && <p className="notice" role="alert">{error}</p>}
        {children}
      </div>
    </div>
  );
}

/* ---------- results ---------- */

export function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2">
      <dt className="label">{label}</dt>
      <dd className="mt-0.5 font-mono text-lg font-semibold text-fg">{value}</dd>
      {hint && <dd className="text-xs text-muted">{hint}</dd>}
    </div>
  );
}

/** Key results; announced politely to assistive technology when they change. */
export function StatGrid({ children, label = "Key results" }: { children: React.ReactNode; label?: string }) {
  return (
    <section className="card" aria-label={label}>
      <h2 className="h3">{label}</h2>
      <dl className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4" aria-live="polite" aria-atomic="false">
        {children}
      </dl>
    </section>
  );
}

export function Interpretation({ children }: { children: React.ReactNode }) {
  return (
    <section className="card" aria-label="Interpretation of this run">
      <h2 className="h3">What this run shows</h2>
      <div className="mt-2 space-y-2 text-sm" aria-live="polite">{children}</div>
      <p className="mt-3 text-xs text-muted">
        Generated from the synthetic model output above. Educational only — not a forecast and not advice for real decisions.
      </p>
    </section>
  );
}

export function ChartFigure({ title, summary, children }: { title: string; summary: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <figure className="card" role="group" aria-labelledby={`${id}-t`} aria-describedby={`${id}-s`}>
      <figcaption>
        <span id={`${id}-t`} className="h3 block">{title}</span>
        <span id={`${id}-s`} className="mt-1 block text-sm text-muted">{summary}</span>
      </figcaption>
      <div className="mt-3">{children}</div>
    </figure>
  );
}

export interface Column<R> { key: string; label: string; value: (row: R) => string }

/** Collapsed table alternative to a chart. Long series are thinned to at most `maxRows` evenly spaced rows. */
export function SeriesTable<R>({ caption, columns, rows, maxRows = 60 }: { caption: string; columns: Column<R>[]; rows: R[]; maxRows?: number }) {
  const stride = Math.max(1, Math.ceil(rows.length / maxRows));
  const shown = stride === 1 ? rows : rows.filter((_, i) => i % stride === 0 || i === rows.length - 1);
  return (
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer font-medium text-accent">Show data table</summary>
      <div className="mt-2 max-h-80 overflow-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label={caption}>
        <table className="table-atlas">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>{columns.map((c) => <th key={c.key} scope="col" className="sticky top-0">{c.label}</th>)}</tr>
          </thead>
          <tbody>
            {shown.map((row, i) => (
              <tr key={i}>{columns.map((c) => <td key={c.key} className="font-mono">{c.value(row)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {stride > 1 && <p className="mt-1 text-xs text-muted">Showing every {stride}th row of {rows.length} (plus the last).</p>}
    </details>
  );
}

/* ---------- charts ---------- */

/**
 * Series styling: colour is always paired with a distinct dash pattern, so lines remain
 * distinguishable without colour (legend swatches show the dash pattern too).
 */
export const SERIES_STYLES = [
  { color: "var(--blue)", dash: undefined },
  { color: "var(--amber)", dash: "7 4" },
  { color: "var(--purple)", dash: "2 3" },
  { color: "var(--accent)", dash: "10 3 2 3" },
  { color: "var(--rose)", dash: "14 4" },
] as const;

export interface SeriesSpec { key: string; name: string; style: number }

const tick = { fill: "var(--muted)", fontSize: 12 };

export function SimLineChart<R extends object>({
  data, xKey, xLabel, yLabel, series, height = 280, yDomain, yScale, yTickFormatter, xTickFormatter,
  referenceLinesY, referenceLinesX, referenceAreas, valueFormatter,
}: {
  data: R[];
  xKey: string;
  xLabel: string;
  yLabel: string;
  series: SeriesSpec[];
  height?: number;
  yDomain?: [number | "auto" | "dataMin" | "dataMax", number | "auto" | "dataMin" | "dataMax"];
  yScale?: "linear" | "log";
  yTickFormatter?: (v: number) => string;
  xTickFormatter?: (v: number) => string;
  valueFormatter?: (v: number) => string;
  referenceLinesY?: { y: number; label: string }[];
  referenceLinesX?: { x: number; label: string }[];
  referenceAreas?: { x1: number; x2: number; label: string }[];
}) {
  const format = valueFormatter ?? ((v: number) => fmtCompact(v));
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 16, right: 16, bottom: 22, left: 8 }} accessibilityLayer>
          <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" vertical={false} />
          <XAxis
            dataKey={xKey} type="number" domain={["dataMin", "dataMax"]} tick={tick} stroke="var(--border)"
            tickFormatter={xTickFormatter} allowDecimals={false}
            label={{ value: xLabel, position: "insideBottom", offset: -12, fill: "var(--muted)", fontSize: 12 }}
          />
          <YAxis
            tick={tick} stroke="var(--border)" width={62} domain={yDomain} scale={yScale}
            allowDataOverflow={yScale === "log"}
            tickFormatter={yTickFormatter ?? ((v: number) => fmtCompact(v))}
            label={{ value: yLabel, angle: -90, position: "insideLeft", fill: "var(--muted)", fontSize: 12, style: { textAnchor: "middle" } }}
          />
          <Tooltip
            contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: "var(--fg)", fontWeight: 600 }}
            itemStyle={{ color: "var(--fg)" }}
            labelFormatter={(v) => `${xLabel}: ${typeof v === "number" ? (xTickFormatter ? xTickFormatter(v) : fmt(v, Number.isInteger(v) ? 0 : 2)) : String(v)}`}
            formatter={(v) => (typeof v === "number" ? format(v) : String(v))}
          />
          {series.length > 1 && (
            <Legend verticalAlign="top" height={30} iconType="plainline" formatter={(value) => <span style={{ color: "var(--fg)", fontSize: 12 }}>{value}</span>} />
          )}
          {referenceAreas?.map((a) => (
            <ReferenceArea
              key={a.label} x1={a.x1} x2={a.x2} fill="var(--muted)" fillOpacity={0.14} stroke="var(--muted)" strokeDasharray="3 3" strokeOpacity={0.6}
              label={{ value: a.label, position: "insideTop", fill: "var(--muted)", fontSize: 11 }}
            />
          ))}
          {referenceLinesY?.map((l) => (
            <ReferenceLine key={l.label} y={l.y} stroke="var(--muted)" strokeDasharray="4 4" label={{ value: l.label, position: "insideTopRight", fill: "var(--muted)", fontSize: 11 }} />
          ))}
          {referenceLinesX?.map((l) => (
            <ReferenceLine key={l.label} x={l.x} stroke="var(--muted)" strokeDasharray="4 4" label={{ value: l.label, position: "insideTopLeft", fill: "var(--muted)", fontSize: 11 }} />
          ))}
          {series.map((s) => {
            const st = SERIES_STYLES[s.style % SERIES_STYLES.length];
            return (
              <Line
                key={s.key} type="linear" dataKey={s.key} name={s.name} stroke={st.color} strokeDasharray={st.dash}
                strokeWidth={2} dot={false} activeDot={{ r: 4 }} isAnimationActive={false}
              />
            );
          })}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SeedNote() {
  return <>Same seed, same inputs → identical run. Change the seed to see run-to-run variation.</>;
}
