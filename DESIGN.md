---
name: Behavix
description: Product analytics for small teams — one endpoint, one key, a numeric dashboard that reads like the product.
colors:
  canvas: "#FFFFFF"
  subtle: "#FAFAFA"
  muted: "#F4F4F5"
  border: "#E4E4E7"
  border-strong: "#D4D4D8"
  border-subtle: "#F1F1F3"
  ink: "#0A0A0A"
  ink-soft: "#171717"
  text-primary: "#0A0A0A"
  text-secondary: "#52525B"
  text-tertiary: "#A1A1AA"
  data: "#2563EB"
  data-soft: "#EFF4FF"
  signal-positive: "#15803D"
  signal-negative: "#DC2626"
  signal-warning: "#B45309"
  signal-positive-soft: "#F0FDF4"
  signal-negative-soft: "#FEF2F2"
  signal-warning-soft: "#FFFBEB"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 600
    lineHeight: "66px"
    letterSpacing: "-0.035em"
  h1:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: "42px"
    letterSpacing: "-0.025em"
  h2:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: "34px"
    letterSpacing: "-0.02em"
  h3:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: "30px"
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "22px"
    letterSpacing: "0em"
  bodyLarge:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "24px"
  small:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
  caption:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "18px"
  micro:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: "16px"
  numeric:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "inherit"
    fontWeight: 500
    lineHeight: "inherit"
    letterSpacing: "-0.01em"
rounded:
  sm: "3px"
  DEFAULT: "4px"
  md: "6px"
  lg: "8px"
  xl: "10px"
spacing:
  gutter: "20px"
  gutterWide: "32px"
  cardPadding: "20px"
  sectionGap: "32px"
  maxWidth: "1152px"
  maxWidthWide: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#FFFFFF"
    borderRadius: "{rounded.md}"
    padding: "10px 16px"
    fontSize: "14px"
    fontWeight: 500
    hoverBackgroundColor: "{colors.ink-soft}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-primary}"
    borderColor: "{colors.border}"
    borderRadius: "{rounded.md}"
    padding: "10px 16px"
    fontSize: "14px"
    fontWeight: 500
    hoverBorderColor: "{colors.border-strong}"
  card:
    backgroundColor: "{colors.canvas}"
    borderColor: "{colors.border}"
    borderRadius: "{rounded.md}"
    borderWidth: "1px"
    padding: "20px"
  stat-cell:
    backgroundColor: "{colors.canvas}"
    padding: "20px"
    labelSize: "12px"
    labelColor: "{colors.text-secondary}"
    valueFontFamily: "{typography.numeric.fontFamily}"
    valueSize: "28px"
    valueWeight: 500
  api-key-chip:
    backgroundColor: "{colors.canvas}"
    borderColor: "{colors.border}"
    borderRadius: "{rounded.md}"
    padding: "6px 10px"
    fontFamily: "{typography.numeric.fontFamily}"
    fontSize: "12px"
---

# Design System: Behavix

## Overview

Behavix is a working tool for operators, not a pitch deck. The whole system is in the register of Linear, Stripe, and PostHog: near-white canvases, ink-black text, neutral steel borders, one data-blue accent, and numbers that wear a uniform. Dashboards are built out of hairline-bordered rectangles sharing 1px dividers; there are no shadows on cards, no gradients, no entrance animations. Inter carries the voice, JetBrains Mono carries every number, API key, timestamp, and event tag. The site reads like the product: tight, numeric, honest.

**The Hairline Rule.** Separation is a 1px line in `#E4E4E7`, never a drop shadow. Cards, cells, rows, headers — every boundary is a hairline. The `boxShadow.card` token exists for emergency pop but is not used by the shipped dashboard or landing.

**The Numeric Uniform Rule.** Every digit a user reads — KPIs, deltas, timestamps, event counts, bar values, API keys, chart ticks — is rendered in JetBrains Mono with `tabular-nums` and slight negative tracking (`-0.01em`). Prose stays in Inter.

**The One-Accent Rule.** Blue (`#2563EB`) belongs to data: chart strokes, chart fills, interactive focus. Primary action is ink-black. Red and green are reserved for signal (delta, error, success) and used one per view.

## Colors

- **Canvas / Subtle / Muted** (`#FFFFFF`, `#FAFAFA`, `#F4F4F5`). Three steps of near-white from page to inset to bar-fill. The landing mock shell uses `subtle` as its outer frame; stat grids use `canvas` tiles over a `border`-colored gap to draw their hairline.
- **Border / Border-strong / Border-subtle** (`#E4E4E7`, `#D4D4D8`, `#F1F1F3`). `border` draws every hairline. `border-strong` is the hover state for outlined buttons and chips. `border-subtle` is for very faint internal dividers.
- **Ink / Ink-soft** (`#0A0A0A`, `#171717`). Ink is the primary button, the wordmark dot, active nav underline, and body text. Ink-soft is the single hover darkening (not a lightening).
- **Text primary / secondary / tertiary** (`#0A0A0A`, `#52525B`, `#A1A1AA`). Three-rank hierarchy; tertiary is for timestamps, scaffolding, and numeric captions.
- **Data / Data-soft** (`#2563EB`, `#EFF4FF`). Chart stroke is the pure data blue; fills are the soft tint at low opacity (0.14 → 0 gradient in the live chart, flat `#EFF4FF` in the landing sparkline).
- **Signal** — `positive` `#15803D`, `negative` `#DC2626`, `warning` `#B45309`, each with a soft counterpart for tinted backgrounds. Used for deltas, suspicious-IP icon, and inline alerts; never as decoration.

## Typography

Inter (variable) at `--font-sans`, JetBrains Mono (variable) at `--font-mono`, both loaded via `next/font/google` in `layout.tsx`. Body sets `font-feature-settings: "cv11", "ss01", "ss03"` on Inter for the alt single-story `a`, slashed zero, and alt `g`.

- **Display 64 / 6xl**. Hero only. Semibold, line-height 66, tracking `-0.035em`.
- **H1 36 / 4xl** and **H2 28 / 3xl**. Section leads on landing. Semibold, negative tracking.
- **H3 22 / 2xl** and **XL 18**. Plan prices, card figures on marketing surfaces.
- **Body 14 / base**. The entire operate surface runs at 14/22. Secondary text at `text-secondary`.
- **Small 13 / sm** and **Caption 12 / xs**. Metric-table rows, chip labels, nav items.
- **Micro 11 / 2xs**. Chart tick labels only.
- **No weight above 600 anywhere.** Semibold is the ceiling, including display. Numeric values are weight 500 in mono.

**The No-Bold Rule.** 600 is the maximum weight in the app. Numbers reach for medium (500) in mono; headlines reach for semibold (600) in Inter. There is no 700/800/900 on any surface.

## Iconography

- **Library:** `lucide-react`, `strokeWidth={2.25}`.
- **Sizes:** 12–18px inline; 14 is the default for buttons and chips.
- **Color:** inherits `currentColor`; status icons pick up a `signal-*` color directly.
- **Rule:** no emoji, no decorative illustration, no custom glyphs. Icons mark state (copied, warning) or direction (arrow-right on CTAs).

## Elevation

Flat. The only shadow token actually consumed by the shipped surfaces is implicit: a 1px solid border. `boxShadow.hairline`, `boxShadow.card`, and `boxShadow.pop` exist in the Tailwind config but are not used by the landing or dashboard; depth is read entirely from hairlines and tonal layering (`canvas` → `subtle` → `muted`).

**The No-Shadow Rule.** A dashboard card is `.hairline rounded-md`, not an elevated card. If a surface needs to pop (modal, popover), the `pop` shadow token is the escape hatch — not the default.

## Shapes

- **Radii** are small and uniform: `3px / 4px / 6px / 8px / 10px`. Buttons and cards are `md` (6px). Marketing frames and plan grids are `lg` (8px). The wordmark dot and square chips are `sm` (3px).
- **The wordmark** is a solid ink square at `rounded-sm` (3px) — a pixel, not a logo.
- **Chart axes** have no axis line and no tick lines; grid is horizontal-only (`CartesianGrid vertical={false}` at `stroke="#F0F0F0"`).

## Layout

- **Container widths:** marketing surfaces use `max-w-6xl` (1152px); operate surfaces use `max-w-7xl` (1280px).
- **Page gutter:** `px-6` on marketing (24px); `px-5 md:px-8` on dashboard (20/32px).
- **Rhythm:** sections stack with `mt-8` (32px) inside the dashboard; marketing uses `py-20 md:py-24` between sections.
- **Grids:** dashboard KPIs are a 2/4-column grid whose dividers are drawn as a 1px `bg-border` gap behind `bg-canvas` cells. Rank tables use a 1/3 column grid at `md`. Landing pricing is a 3-column hairline grid (no internal borders between tiles, since the outer hairline wraps them all).
- **Sticky header:** dashboard header is `sticky top-0 z-30 bg-canvas/95 backdrop-blur hairline-b`, h-14.

## Interaction

- **Transition:** every interactive element uses `transition-colors` (Tailwind default 150ms). No transforms, no scale, no shadow transitions. No entrance animations anywhere.
- **Hover:** body links lift `text-secondary → text-primary`. Outlined buttons move `border → border-strong`. Primary buttons move `ink → ink-soft` (darker, not lighter).
- **Focus:** global `:focus-visible` is a `2px solid #0A0A0A` outline with `2px` offset and `3px` border-radius. Honored on every input, button, and link; never removed.
- **Selection:** `::selection` is ink on white reversed — `background #0A0A0A`, `color #FFFFFF`.
- **Scrollbar:** 10px custom-painted thumb in `border` color, rounded pill, hover darkens to `border-strong`.
- **Loading:** the only motion in the app is `animate-spin` on the refresh icon while fetching. No skeleton shimmer; the dashboard skeleton is a static set of hairline rectangles.

## Components

### Buttons

- **Primary.** `bg-ink text-white rounded-md px-4 py-2.5 text-sm font-medium`, hover `bg-ink-soft`. The CTA variant adds a trailing `ArrowRight 14px` icon.
- **Secondary.** `border border-border text-text-primary rounded-md px-4 py-2.5`, hover `border-border-strong`. Same geometry as primary — buttons line up on a baseline.
- **Icon/compact.** `rounded-md px-3 py-1.5 text-sm`, used for header nav CTAs and refresh.

### Card

A hairline-bordered surface: `.hairline rounded-md bg-canvas`. The canonical card has a `.hairline-b` header strip (`px-5 py-3`) with a left-aligned `text-sm font-medium` title and a right-aligned mono micro-metadata (count, "30d", "visits"). Body is unpadded for lists (each row paints its own padding + hairline-t) or `p-5` for chart/empty bodies.

### Stat cell (KPI)

Grid of `bg-canvas p-5` tiles over a `bg-border` 1px gap. Label is `text-xs text-text-secondary`. Value is `.num mt-2 text-3xl font-medium` (mono, 28px, medium). Delta is `.num mt-1 text-xs` colored by sign (`signal-positive` / `signal-negative`).

### Rank table (bar list)

A `<ul>` of rows, each `relative px-5 py-2.5 text-sm` with a `.hairline-t` between rows. A `pointer-events-none absolute inset-y-0 left-0 bg-muted` span paints an inline horizontal bar whose width is `(value / max) * 100%`. Label and value sit above the bar; value is `.num`.

### API key chip

An inline `<button>` chip: `border border-border bg-canvas rounded-md px-2.5 py-1.5 text-xs`. Key text is mono (`.num`) truncated/masked; trailing icon toggles `Copy → Check` (Check uses `signal-positive`). Hover darkens the border to `border-strong`.

### Event tag

Small mono pill labelling event type; one per recent-event row. Reads like a type signature in the log.

### Navigation

Dashboard nav is a horizontal strip of links inside a 56px-high sticky header. Active link carries a 1px ink underline absolutely positioned at `-bottom-px` (`absolute inset-x-3 -bottom-px h-px bg-ink`) — the underline replaces a pill background. Inactive links are `text-secondary`, hover to `text-primary`. Marketing nav is the same strip without the underline.

### Chart (area/line)

Recharts `AreaChart` with:
- `CartesianGrid vertical={false} stroke="#F0F0F0"` — horizontal grid only.
- `XAxis`/`YAxis` with `axisLine={false}`, `tickLine={false}`, tick font `11px` mono in `#A3A3A3`.
- `Area stroke="#2563EB" strokeWidth={1.5}` over a vertical gradient from `#2563EB` at opacity 0.14 to 0.
- `Tooltip` content: white, 1px `#E5E5E5` border, 6px radius, 12px text, `#525252` label; cursor is a 2-dash `#E5E5E5` vertical line.
- `activeDot r=3 fill #2563EB`; `dot={false}`. No markers in the resting state.

The static landing sparkline uses the same vocabulary: `fill="#EFF4FF"` solid under a `stroke="#2563EB" strokeWidth="1.5"` path.

### Code block

Reversed card: `bg-ink text-white rounded-md hairline`. Header is a `border-b border-white/10 px-4 py-2 text-xs` row with left label and right status, both mono. Body is `<pre>` at `.num ... text-xs text-white/90`. The only dark surface in the system.

## Do's and Don'ts

### Do:
- Do render every number in `.num` (JetBrains Mono, `tabular-nums`, `-0.01em`): KPIs, deltas, timestamps, API keys, chart ticks, event counts.
- Do separate with hairlines. One divider — 1px `#E4E4E7` — handles cards, rows, columns, headers, and nav strips.
- Do keep one accent per view. Blue for data and focus; ink-black for primary action; one signal color for a delta.
- Do use the three-step canvas (`#FFFFFF` → `#FAFAFA` → `#F4F4F5`) for depth. Tonal layering replaces shadow.
- Do strip chart axes: no axis line, no tick line, horizontal grid only, mono ticks at 11px.
- Do hover-darken primary (`ink → ink-soft`) and hover-strengthen borders (`border → border-strong`).

### Don't:
- Don't use drop shadows on dashboard cards. The `pop` shadow is reserved for floating overlays, not for lifting a KPI tile.
- Don't exceed semibold (600). No 700/800/900 anywhere, including display type.
- Don't introduce a second accent hue. If a surface needs another distinction, use weight, mono, or a signal color — never a new palette entry.
- Don't animate entrances. No fade-in, no slide-up, no stagger. The only motion is `animate-spin` on the refresh icon and the 150ms `transition-colors` on hover.
- Don't use emoji or decorative glyphs. Lucide icons at `strokeWidth={2.25}` only.
- Don't render body or UI chrome in mono. Mono is reserved for numbers, keys, code, timestamps, and event tags.
