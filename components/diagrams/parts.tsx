/**
 * Shared SVG primitives for the atlas diagrams. Server-component safe: no hooks, no client JS.
 * Coordinates are in viewBox units; diagrams are designed around a 760-unit width.
 * Text colour comes from the `.diagram text { fill: currentColor }` rule in globals.css;
 * anything that must differ (muted text) uses an inline style so it wins over that rule.
 */
import type { ReactNode } from "react";

export type Tone = "neutral" | "accent" | "purple" | "green" | "cyan" | "blue" | "amber" | "rose";
const TONES: Tone[] = ["neutral", "accent", "purple", "green", "cyan", "blue", "amber", "rose"];

export const toneStroke = (t: Tone) => (t === "neutral" ? "var(--muted)" : `var(--${t})`);
export const toneFill = (t: Tone) => (t === "neutral" ? "var(--surface-2)" : `var(--${t}-soft)`);
const boxStroke = (t: Tone) => (t === "neutral" ? "var(--border)" : `var(--${t})`);

export const STROKE = 1.5;
const MONO = "var(--font-mono)";

type Lines = string | string[];
const arr = (l?: Lines) => (l == null ? [] : Array.isArray(l) ? l : [l]);

/** Arrowhead markers, one per tone, namespaced by diagram id so several diagrams can share a page. */
export function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      {TONES.map((t) => (
        <marker
          key={t}
          id={`${id}-ah-${t}`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="8"
          markerHeight="8"
          markerUnits="userSpaceOnUse"
          orient="auto-start-reverse"
        >
          <path d="M0 1 L10 5 L0 9 z" fill={toneStroke(t)} />
        </marker>
      ))}
    </defs>
  );
}

/** Root <svg> with accessible name/description and the arrowhead defs. */
export function Frame({
  id,
  w = 760,
  h,
  title,
  desc,
  children,
}: {
  id: string;
  w?: number;
  h: number;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      width="100%"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      fontSize={12}
      style={{ display: "block", height: "auto" }}
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{desc}</desc>
      <ArrowDefs id={id} />
      {children}
    </svg>
  );
}

/** Rounded box with a bold title and optional muted sub-lines, centred vertically. */
export function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone = "neutral",
  dashed,
  plain,
  mono,
  rx = 8,
  titleSize = 12,
  subSize = 11,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: Lines;
  sub?: Lines;
  tone?: Tone;
  dashed?: boolean;
  /** Regular-weight title. */
  plain?: boolean;
  /** Monospace sub-lines (code, formulas). */
  mono?: boolean;
  rx?: number;
  titleSize?: number;
  subSize?: number;
}) {
  const t = arr(title);
  const s = arr(sub);
  const lh = 14;
  const first = y + h / 2 - ((t.length + s.length) * lh) / 2 + lh / 2;
  const cx = x + w / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={rx}
        fill={toneFill(tone)}
        stroke={boxStroke(tone)}
        strokeWidth={STROKE}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      {t.map((line, i) => (
        <text
          key={`t${i}`}
          x={cx}
          y={first + i * lh}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={titleSize}
          fontWeight={plain ? 400 : 600}
        >
          {line}
        </text>
      ))}
      {s.map((line, i) => (
        <text
          key={`s${i}`}
          x={cx}
          y={first + (t.length + i) * lh}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={subSize}
          style={{ fill: "var(--muted)", fontFamily: mono ? MONO : undefined }}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** Free text label. `y` is the vertical centre of the first line. `caps` gives the small-caps group-label style. */
export function Label({
  x,
  y,
  children,
  anchor = "start",
  size = 11,
  muted,
  caps,
  bold,
  mono,
  lh = 13,
}: {
  x: number;
  y: number;
  children: Lines;
  anchor?: "start" | "middle" | "end";
  size?: number;
  muted?: boolean;
  caps?: boolean;
  bold?: boolean;
  mono?: boolean;
  lh?: number;
}) {
  const lines = arr(children);
  const style: React.CSSProperties = {};
  if (muted || caps) style.fill = "var(--muted)";
  if (mono) style.fontFamily = MONO;
  return (
    <g>
      {lines.map((line, i) => (
        <text
          key={i}
          x={x}
          y={y + i * lh}
          textAnchor={anchor}
          dominantBaseline="central"
          fontSize={size}
          fontWeight={caps || bold ? 600 : 400}
          letterSpacing={caps ? 0.8 : undefined}
          style={style}
        >
          {caps ? line.toUpperCase() : line}
        </text>
      ))}
    </g>
  );
}

export type Pt = [number, number];

/** Returns an Arrow component bound to a diagram's marker ids. Path is a polyline through `pts`. */
export function makeArrow(id: string) {
  return function Arrow({
    pts,
    tone = "neutral",
    dashed,
    both,
    head = true,
  }: {
    pts: Pt[];
    tone?: Tone;
    dashed?: boolean;
    /** Arrowheads at both ends (two-way exchange). */
    both?: boolean;
    /** Set false for a plain connector line. */
    head?: boolean;
  }) {
    const d = pts.map(([px, py], i) => `${i === 0 ? "M" : "L"}${px} ${py}`).join(" ");
    const marker = `url(#${id}-ah-${tone})`;
    return (
      <path
        d={d}
        fill="none"
        stroke={toneStroke(tone)}
        strokeWidth={STROKE}
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeDasharray={dashed ? "5 4" : undefined}
        markerEnd={head ? marker : undefined}
        markerStart={head && both ? marker : undefined}
      />
    );
  };
}

/** Junction dot where one line joins another. */
export function Dot({ x, y, tone = "neutral" }: { x: number; y: number; tone?: Tone }) {
  return <circle cx={x} cy={y} r={3} fill={toneStroke(tone)} />;
}

/** Dashed container with a small-caps label, for grouping related boxes. */
export function Group({
  x,
  y,
  w,
  h,
  label,
  tone = "neutral",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  tone?: Tone;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill="none"
        stroke={boxStroke(tone)}
        strokeWidth={STROKE}
        strokeDasharray="5 4"
      />
      {label ? (
        <Label x={x + 12} y={y + 15} caps>
          {label}
        </Label>
      ) : null}
    </g>
  );
}
