# DESIGN.md — Pavan Praneeth Katakam portfolio

Static site: `index.html`, `styles.css`, `main.js`. Vanilla JS. CDN: GSAP 3.12 + ScrollTrigger (cdnjs), Lenis (unpkg). Content from `content.json`, inlined as `const CONTENT = {...}` and rendered by `main.js`. Never invent copy, numbers or links: everything not in the "Microcopy" lists below comes from CONTENT.

---------------------------------------------------------------------
## 1. Concept and art direction

**"The Checkpoint."** An editorial / terminal hybrid printed on warm paper. His flagship work is a gateway that inspects every call and stamps it ALLOW, LOG, APPROVE or BLOCK, so the whole site is built as a checkpoint: four tier colors are the only accent colors, section labels read like decision-log lines (`[ALLOW] selected work`), and the hero is a live miniature of the gateway routing calls.
Paper background, ink text, a serif display face and mono "log" labels make it feel like a printed lab report that happens to run, which avoids the dark-navy, gradient and glass look entirely.

Visual rules:
- Flat color only. No gradients, no blur, no box-shadows, no glow. Depth comes from 1px rules, color inversion (paper to ink sections) and motion.
- Asymmetric, left-aligned, 12-col grid with hanging labels in the left margin. Nothing is centered except the mobile menu's close button.
- Ruled lines (1px ink at 14% or solid ink) divide content like a ledger.
- Tier colors appear only as: small tier tags, cursor border, hover sweeps, progress bar, the hero trace, skill "inspection" and focus rings. Never as large fills except hover sweeps.
- Corners are square (radius 0) except the tier tag pill (2px) and focus ring (2px). Square = instrument, not app.

---------------------------------------------------------------------
## 2. Design tokens

Declare as CSS custom properties on `:root`.

### 2.1 Color

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F3F0E7` | page background |
| `--paper-2` | `#E9E5D8` | alt band / hover row background |
| `--ink` | `#15140F` | primary text, rules, dark section bg |
| `--ink-2` | `#1F1E18` | card bg on dark section |
| `--muted` | `#55524A` | secondary text on paper (6.7:1) |
| `--rule` | `rgba(21,20,15,.16)` | hairlines on paper |
| `--rule-strong` | `#15140F` | section top rules |
| `--allow` | `#1F6B46` | ALLOW green on paper (5.7:1) |
| `--log` | `#8A6100` | LOG ochre on paper (4.8:1) |
| `--approve` | `#2B4BA0` | APPROVE ultramarine on paper (7:1) |
| `--block` | `#C0301B` | BLOCK vermilion on paper (5.1:1) |
| `--on-ink` | `#F3F0E7` | text on dark sections |
| `--on-ink-muted` | `#B3AE9F` | secondary text on dark (8:1 on ink) |
| `--rule-dark` | `rgba(243,240,231,.18)` | hairlines on dark |
| `--allow-d` | `#5FD39A` | tier colors on dark bg |
| `--log-d` | `#E5B64C` | |
| `--approve-d` | `#86A6FF` | |
| `--block-d` | `#FF7A63` | |
| `--focus` | `#C0301B` on paper, `#FFD166` on ink | focus ring color |

Tier tag = mono 11px uppercase, letter-spacing .08em, `padding: 2px 6px`, 1px border in tier color, text in tier color, transparent bg, radius 2px. Use `-d` variants inside `.on-ink` scopes.
`::selection { background: var(--ink); color: var(--paper) }`.
Body `background: var(--paper); color: var(--ink)`. Add NO texture/noise.

### 2.2 Fonts (Google Fonts, `display=swap`, preconnect both hosts)
- Display: **Instrument Serif** 400 + 400 italic. Used for name, section titles, project titles, big numerals.
- Body: **Hanken Grotesk** 400, 500, 600. Paragraphs, buttons, nav.
- Mono: **IBM Plex Mono** 400, 500. Labels, tier tags, trace, periods, stack chips, counters.
URL: `https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap`
Stacks: display `"Instrument Serif", "Times New Roman", serif`; body `"Hanken Grotesk", system-ui, sans-serif`; mono `"IBM Plex Mono", ui-monospace, Menlo, monospace`.
`font-variant-numeric: tabular-nums` on all counters and metrics.

### 2.3 Type scale

| Token | Size | Line-height | Face / notes |
|---|---|---|---|
| `--t-hero` | `clamp(52px, 10.5vw, 164px)` | .92 | display, letter-spacing -0.02em |
| `--t-h2` | `clamp(40px, 6vw, 88px)` | .98 | display, -0.015em |
| `--t-h3` | `clamp(30px, 3.6vw, 56px)` | 1.02 | display (project titles in panels) |
| `--t-h4` | `clamp(22px, 2.2vw, 30px)` | 1.1 | display (row titles, org names) |
| `--t-num` | `clamp(48px, 7vw, 112px)` | .95 | display numerals (stats) |
| `--t-lead` | `clamp(20px, 2vw, 28px)` | 1.35 | body 400 (tagline, about lead) |
| `--t-body` | `clamp(16px, 1.1vw, 18px)` | 1.6 | body 400 |
| `--t-small` | `14px` | 1.5 | body |
| `--t-label` | `12px` | 1.4 | mono 500, uppercase, letter-spacing .1em |
| `--t-mono` | `13px` | 1.5 | mono 400 |

Max paragraph width `62ch`. Body text never below 16px on mobile.

### 2.4 Spacing (4px base)
`--s-1:4px --s-2:8px --s-3:12px --s-4:16px --s-5:24px --s-6:32px --s-7:48px --s-8:64px --s-9:96px --s-10:144px --s-11:200px`
Section vertical padding: `clamp(96px, 14vw, 200px)` top and bottom (`--s-9`/`--s-11`). Page gutter `--gutter: clamp(16px, 4vw, 56px)`. Content max-width `1360px`, centered with `margin-inline:auto` (the content itself is left-aligned). Grid: 12 cols, column gap 24px (16px under 720px).

### 2.5 Radii
`--r-0: 0` (default), `--r-tag: 2px`. No other radii. Custom cursor dot is the only circle.

### 2.6 Easing and duration
CSS:
- `--ease-out: cubic-bezier(.16, 1, .3, 1)` (expo-out feel; reveals)
- `--ease-in-out: cubic-bezier(.65, 0, .35, 1)` (panels, menu, sheets)
- `--ease-snap: cubic-bezier(.2, .8, .2, 1)` (hover micro)
GSAP equivalents: `expo.out`, `power3.inOut`, `power3.out`.
Durations: `--d-fast: 160ms` (color/hover), `--d-med: 450ms`, `--d-slow: 800ms`, `--d-reveal: 900ms`, `--d-sheet: 700ms`, `--d-count: 1600ms`.
Set `gsap.defaults({ ease: "expo.out", duration: .9 })`.

### 2.7 Focus
`:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; border-radius: 2px }`. Never `outline:none` without replacement. Skip link first in DOM: "Skip to content", visible on focus (top-left, ink bg, paper text, 12px 16px padding).

---------------------------------------------------------------------
## 3. Global structure and behaviour

Landmarks: `<header>` (nav), `<main id="main">` containing `<section>`s each with `aria-labelledby`, `<footer>`. One `<h1>` (the name). Section titles `<h2>`. Project titles `<h3>`.

Section order and ids: hero `#top`, brief `#brief` (about + stats), featured `#work`, other `#also`, experience `#record`, education (within `#record`), skills `#skills`, contact `#contact`, footer.

Section header pattern (`.sec-head`): a 1px solid ink rule (draws in), under it a row: left mono label `[TIER] name` (tier tag colored + mono muted text), right side mono counter `§ 02`. Then the h2.

Tier tag mapping for section labels (decorative):
- brief: `[LOG] the brief` ; featured: `[ALLOW] selected work` ; other: `[LOG] also shipped` ; record: `[APPROVE] the record` ; skills: `[ALLOW] toolkit` ; contact: `[BLOCK] spam` (struck-through, see contact).

Scroll progress bar: fixed top, height 3px, full width, 4 equal segments in `--allow --log --approve --block` (flat). Each segment is filled by `scaleX` (origin left) driven by total page scroll progress: segment i fills over progress range [i/4, (i+1)/4]. Unfilled segments are `--rule`. Implement with one ScrollTrigger on `document.documentElement` (scrub: true) updating four scaleX values. Keep it under reduced motion, updated without smoothing.

Lenis: `new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })`; `lenis.on('scroll', ScrollTrigger.update)`; `gsap.ticker.add(t => lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0)`. Anchor links call `lenis.scrollTo(target, {offset:-72, duration:1.4})`. Nested scroll areas (sheets, mobile menu) get `data-lenis-prevent`. Not initialised if reduced motion (use native scroll + `scroll-behavior:auto`). Stop Lenis (`lenis.stop()`) while mobile menu open or loader running.

Reduced-motion master switch: `const RM = matchMedia('(prefers-reduced-motion: reduce)').matches`. If RM: no Lenis, no loader, no pin, no cursor, no split/reveals (all elements rendered in final state), counters show final value, hero trace renders as a static frozen frame (see 4.2), hover effects become instant color changes only (transition `var(--d-fast)` color/background/border only). Also listen to `change` event: if it flips to reduce at runtime, `ScrollTrigger.getAll().forEach(t=>t.kill())`, `gsap.globalTimeline.clear()`, `gsap.set('[data-reveal], ...', {clearProps:'all'})` and reload layout via `location.reload()` (simplest acceptable).

No-JS: `<noscript>` message inside main: "This page renders with JavaScript. Reach me at praneethkataka@gmail.com." Add `html.js` class by inline script in head; hidden-initial states are scoped under `.js` so content is never invisible if JS fails.

---------------------------------------------------------------------
## 4. Sections

### 4.0 Loader (page-load sequence)
Show only if not RM and `sessionStorage.getItem('ppk-loaded')` is empty (set it after). Full-viewport `position:fixed; inset:0; z-index:100; background: var(--ink); color: var(--on-ink)`.
Contents, left-aligned bottom-left at `padding: var(--gutter)`:
- Mono 12px line 1: `inspecting page…`
- Six thin horizontal ticks (each 40px x 2px, gap 8px), labeled by `title` only, representing the six analyzers.
- Large mono counter 13px right-aligned bottom-right: `000` → `100`.
- After ticks: a tier tag `ALLOWED` in `--allow-d`.

Timeline (total ≈ 1.6s):
1. t=0: ticks `scaleX 0→1` (origin left) background `--on-ink`, duration .22, stagger .14 (they finish by ≈ 1.0s). Counter tweens 0→100 over 1.0s `power2.inOut` (rounded integers, padded to 3 digits).
2. t=1.05: line 1 text swaps to `verdict:` and tag `ALLOWED` fades in (opacity 0→1, y 6→0, .25s).
3. t=1.3: curtain exit: loader `clipPath: inset(0 0 0% 0)` → `inset(0 0 100% 0)` (wipes upward), duration .8, `power3.inOut`. Simultaneously start hero intro (4.2) at t=1.45 (overlap).
4. On complete: `display:none`, `lenis.start()`, `ScrollTrigger.refresh()`.
If skipped (repeat visit or RM): hero intro runs immediately (RM: none).
Safety: a 4s timeout force-removes loader.

### 4.1 Nav
Fixed header, height 64px, full width, padding-inline var(--gutter), background `var(--paper)` at 92% (rgba(243,240,231,.92), no blur), bottom border 1px `--rule`. Sits under the progress bar (bar is z-index above).
Desktop layout: left: mark `PPK` (display serif 28px) + mono 12px muted `ML & AI systems` (hidden <1000px). Right: links `Work`, `Also`, `Record`, `Skills`, `Contact` (body 500 15px) and a button `Email me` (outlined: 1px ink border, padding 10px 16px, square corners; hover: fill ink, text paper).
Link hover (text-roll): each link contains two stacked copies in an `overflow:hidden; height:1.2em` wrapper; on hover/focus-visible copy 1 translates Y 0→-100% and copy 2 -(-100%)→0 with `--d-med var(--ease-out)`; the second copy is `aria-hidden`. Active-section indicator: a 6px square (tier color cycling by order: Work allow, Also log, Record approve, Skills allow, Contact block) before the link, `scaleX` 0→1; updated by ScrollTrigger `onToggle` per section.
Behavior: hides on scroll down (translateY 0→-100%, .4s power3.inOut) after 120px scrolled, reappears on scroll up or when focus is inside it. Always visible at top. RM: always visible, no transition.
Mobile (<860px): left `PPK`; right a text button `Menu` (mono 13px, border 1px ink, padding 8px 12px, `aria-expanded`, `aria-controls="menu"`). Desktop links hidden.

### 4.2 Mobile menu
`<div id="menu" role="dialog" aria-modal="true" aria-label="Menu">` fixed inset 0, background `--ink`, color `--on-ink`, `data-lenis-prevent`, `inert` when closed.
Content: top row `PPK` + button `Close` (same style, on-ink). List of 5 links in display serif `clamp(48px,14vw,80px)`, line-height 1, left-aligned, each prefixed by mono 12px number `01`..`05` and below the list: email link, GitHub, LinkedIn, Hugging Face (mono 14px), and `person.location`.
Open: `clip-path: inset(0 0 100% 0)` → `inset(0 0 0% 0)` .7s `power3.inOut`; links `yPercent 100→0` (each in overflow-hidden line) stagger .07, start .25s into open, duration .8 `expo.out`. Close: reverse in .5s. Esc closes, clicking a link closes then scrolls. Focus: move to Close button on open; trap Tab within menu; return focus to Menu button on close. `lenis.stop()` while open, body `overflow:hidden`.
RM: toggles instantly (no clip, no stagger).

### 4.3 Hero `#top`
Min-height `100svh`, padding-top 112px, padding-bottom var(--s-7). Not centered: all text hangs from the left margin.

Desktop layout (>=1000px), vertically: 
1. Row A (top): mono 12px muted two items spaced apart (flex, justify space-between): left `person.role` (uppercase), right `person.location`.
2. `<h1>` name in 3 lines: `Pavan` / `Praneeth` / `Katakam`, display serif `--t-hero`. Line 2 `Praneeth` is italic and indented by 1 grid column (8.33%); line 3 indented by 2 columns. Color ink. After `Katakam` place a 0.14em tall, 0.5em wide `--block` colored bar after the final letter that blinks only during load, static afterward (a "cursor" in terminal feel; not a typewriter). Under RM it is static.
3. Row B: grid, 12-col. Cols 1–5: `person.tagline` (`--t-lead`, max 30ch lines naturally) and below it `person.status` in mono 13px muted (render the string as is, preceded by an 8px square filled `--allow`). Two buttons below: `See the work` (filled ink, paper text, links to `#work`) and `Email me` (outlined, mailto). Button style: padding 16px 24px, body 600 15px, square, text-roll hover plus magnetic (4.9).
4. Cols 6–12 (right of Row B) and below name on mobile: the **Checkpoint trace** (the signature element, spec below).
Scroll cue: bottom-left mono 12px `scroll ↓` with a 1px 40px line that animates `scaleY` loop (hidden in RM and on mobile).

Mobile (<720px): stack: Row A (role only, location moves under trace), h1 (no indents, `--t-hero` min 52px: "Praneeth" fits at 360px since 52px*~4.2em < 328px), tagline, status, buttons full-width stacked (gap 12px), then trace.

#### Signature: Checkpoint trace (`.trace`)
A miniature of the gateway. Container: `position:relative; height: 300px (desktop) / 260px (mobile); border-top and border-bottom 1px solid ink; overflow:hidden; font: mono 13px`. `aria-hidden="true"` with an adjacent visually-hidden sentence: "Decorative diagram: example tool calls pass a checkpoint and are allowed, logged, held for approval or blocked." Caption below in mono 11px muted: `illustrative trace`.

Geometry (percent of container width W, height H):
- **Input rail**: from x=0 to gate. Single horizontal 1px line at y = 50% (rule color).
- **Gate**: vertical 2px ink line at x = 46% (desktop) / 40% (mobile), full height. Along it six small squares (8px, 1px ink border, paper fill) evenly spaced vertically (analyzer ticks); each carries a mono 10px label to its left, only on desktop, muted: `tool risk`, `scope`, `dlp`, `injection`, `anomaly`, `external` (condensed forms of the analyzer names in highlights; shown at 10px). Label above gate: mono 11px `gateway`.
- **Output rails**: four horizontal 1px lines at y = 12.5%, 37.5%, 62.5%, 87.5%, running from the gate to the right edge. At the right end of each rail, right-aligned, its tier tag: `ALLOW` (allow), `LOG` (log), `APPROVE` (approve), `BLOCK` (block). Rails take their tier color at 35% opacity.
- **Call chips** (`.call`): mono 12px, `padding: 4px 8px`, 1px ink border, paper fill, white-space nowrap. Texts (illustrative; keep exactly these 8): 
  1. `fs.read("notes.md")` → ALLOW
  2. `http.get("status")` → LOG
  3. `db.drop("users")` → BLOCK
  4. `mail.send(all)` → APPROVE
  5. `search("docs")` → ALLOW
  6. `shell.run("rm -rf")` → BLOCK
  7. `calendar.read()` → LOG
  8. `payments.refund()` → APPROVE

Animation (GSAP master timeline `traceTL`, `repeat:-1`, `repeatDelay:1.5`), chips are pre-created absolutely positioned at `left: 0; top: 50%; transform: translate(-110%,-50%)`:
For chip i with start time `ti = 1.8 + i*0.95` (first begins after hero intro):
1. Enter: `x` from `-110%` of own width to the position where chip's right edge touches the gate minus 12px; duration 1.1, ease `power2.out`.
2. Scan (at arrival): the six gate squares flash in sequence top to bottom: each `backgroundColor paper→ink` for .12s then back, stagger .07 (total .5s). The chip is held still during scan. Gate line `scaleX` 1→1.8 pulse for .15s on scan start.
3. Verdict (scan end): chip border and text change to the tier color (`--allow` etc.) over .15s; a mono 10px tier tag appears attached above-left of chip (`opacity 0→1, y 4→0`). Chip then moves (x continues, y from 50% to target rail, simultaneous, `power3.inOut`, .6s):
   - ALLOW: slides along its rail to ~84% width then fades out (opacity→0, .4s) with x +16.
   - LOG: slides to ~70% width, then a 1px tier-color tick (6px tall) is appended to the rail at that x and stays until cycle end (a logged mark); chip fades out.
   - APPROVE: slides to ~62% width and stops; the border dashes (`border-style: dashed`) and the chip pulses `opacity 1→.55→1` twice (.5s each); after 1.1s hold, border turns solid `--allow` and chip continues to ~84% and fades (human approved).
   - BLOCK: moves only to gate+6% and stops against its rail; shakes `x ±4px` x3 (.06s each, `power1.inOut`), then text gets `text-decoration: line-through`, chip `scaleX 1→0` with origin left over .35s, opacity to 0. A 2px `--block` wall (vertical, 24px tall) appears at the stop point for .6s.
4. Cycle end: remove log ticks (fade .4s) before repeat.
Hold the whole timeline paused until hero intro completes (`traceTL.play()` from intro timeline). Pause (`traceTL.pause()`) when hero is out of view (ScrollTrigger `onToggle` on hero) and when `document.hidden`.
Hover on trace (pointer devices): timeScale tween to .35 over .4s while hovering, back to 1 on leave. Keyboard: none needed (decorative).
Mobile: the output rails keep labels `ALLOW/LOG/APPROVE/BLOCK` (10px). Gate labels hidden. Only chips 1–4 appear (hide 5–8) to keep the loop short.
**RM**: no timeline. Render a frozen frame: four chips (1,2,4,3 as: allow, log, approve, block) already sitting in their rails at their final positions with tier tags visible, block chip with line-through. Gate squares filled ink.

#### Hero intro timeline (after loader, or immediately)
Target `h1 .line > span` (each line wrapper `overflow:hidden; display:block`, inner span):
- `yPercent: 110 → 0`, `rotate: 3 → 0` (transform-origin left bottom), duration 1.2, `expo.out`, stagger .12.
Then at `-=0.7`: Row A items `opacity 0→1, y 12→0`, .8, stagger .1; tagline split by words (wrap each word in `span`; `overflow:hidden` mask per word) `yPercent 100→0` duration .9 stagger .025; status line `opacity 0→1` .6; buttons `y 16→0, opacity` stagger .1; trace container `clipPath inset(0 100% 0 0)` → `inset(0 0% 0 0)` 1.1s `power3.inOut`, rails scaleX 0→1 stagger .08 inside, then call `traceTL.play()`.
Name hover (pointer devices): hovering over a letter does nothing. Instead, the block bar after `Katakam` blinks at 1.06s steps(1) during load only.
Hero scroll-out (scrub, only desktop non-RM): h1 `yPercent 0 → -12` and trace `y 0 → -40`, ScrollTrigger trigger hero, start `top top`, end `bottom top`, scrub 0.6.

### 4.4 Brief `#brief` (about + stats)
Section header `[LOG] the brief` (no h2; use a visually hidden `<h2>The brief</h2>`); the two `about` paragraphs are the content, laid out as a large pull paragraph. Layout desktop: cols 1–3 empty margin with sticky mono label `Brief`; cols 4–11: `about[0]` in `--t-lead` size, and below it `about[1]` in `--t-body` muted-ink (`--ink`, not muted, for contrast) with phrase highlighting: none (keep clean).
Below, **stats ledger**: 4-column grid (desktop) with ruled borders: top 1px solid ink on the row, vertical 1px `--rule` dividers between cells, each cell padding `32px 24px 40px 0` (first cell 0 left). Cell: numeral (`--t-num` display, tabular) then label (mono 12px uppercase muted, max 22ch) below. A 6px square in a tier color precedes each label in order: allow, log, approve, block.
Mobile: 2x2 grid; numerals clamp down (48px).
Fields: `stats[].value`, `stats[].label`.

Animations:
- about paragraphs: paragraph `opacity 0→1, y 32→0`, 0.9s expo.out, trigger `top 85%`.
- Ledger top rule draws (`scaleX 0→1`, 1.2s, `power3.inOut`).
- **Count-up** (each stat numeral): trigger `top 85%`, once. Parse string with `/^([^\d]*)([\d,]*\.?\d+)(.*)$/`: prefix, number, suffix (cases in content: `1,111`, `0.990`, `75,727`, `0.930`, `1.2%`, `14.5 ms`, `~470`). Decimals = digits after `.` in the original (keep trailing zeros: `0.990`). If original contains `,` format with `toLocaleString('en-US')` and `minimumFractionDigits=decimals`. Tween an object `n: 0 → target`, duration 1.6 (`--d-count`), ease `power3.out`, stagger .12 across cells, `onUpdate` writes `prefix + formatted + suffix`. Set element `aria-label` to the final string and the visible text `aria-hidden` during count (or simply set the final value in a visually hidden span). Also during count numeral color `--muted` → `--ink` at end (.3s).
- The 6px tier squares scale 0→1 pop (`back.out(2)`) as each count starts.
RM: final values immediately, no tween.

### 4.5 Featured projects `#work` (pinned horizontal "case files")
Items: `projects.filter(p => p.featured)` = 4: Adaptive MCP Security Gateway, USWTDB, DermaScan AI, Agent Orchestrator.
Section bg: `--ink`, text `--on-ink` (the page inverts here; scope class `.on-ink` flips token usage to `-d` tier colors and `--rule-dark`).

**Desktop (>=1000px, not RM)**: pinned, horizontal scroll.
Structure: `<section id="work" class="work"> <div class="work-pin"> <header class="sec-head"/> <div class="track"> <article class="panel">×4 </div> <div class="work-hud"/> </div> </section>`.
- `.work-pin` height `100svh`, `display:flex; flex-direction:column; padding-top: 88px` (below nav).
- Sec head (compact, top-left, pinned): label `[ALLOW] selected work`, h2 `Four things I'd show first.` at `--t-h3` size (single line, left).
- Track: `display:flex; gap: 32px; padding-inline: var(--gutter)`; each panel `flex: 0 0 min(1040px, 82vw)`, height `min(620px, calc(100svh - 280px))`, min-height 520px.
- HUD (bottom, inside pin, padding-inline gutter, height 56px): left mono `01 / 04` (current index updates), center-left a 4-segment progress bar (each segment 1px tall → 3px, flat, tier-colored `-d`, fills by scaleX as the track passes: segment i fills in track progress [i/4,(i+1)/4]); right mono muted `scroll →`  (hidden after first panel change).
- ScrollTrigger: `trigger:'.work', start:'top top', end: () => '+=' + (track.scrollWidth - innerWidth + 200), pin:'.work-pin', scrub: 0.6, anticipatePin:1, invalidateOnRefresh:true`, animation `gsap.to(track,{x:()=> -(track.scrollWidth - innerWidth + gutterPx), ease:'none'})`. Snap: `snap: { snapTo: 1/(n-1) , duration:{min:.2,max:.6}, ease:'power2.inOut', delay: .08 }` but disable snapping while a sheet is open.
- Panel entry parallax: inside each panel, the giant index numeral (`01`) moves `x: 80 → -80` over the panel crossing the viewport (`containerAnimation` = the horizontal tween, scrub true).
- Panel metrics count-up triggers when panel left edge reaches 80% viewport: ScrollTrigger with `containerAnimation`, `start:'left 80%'`, once. Same count-up function as 4.4 (stagger .1).
- Panels not yet in view sit at `opacity 1` (no hiding); instead each panel's `.panel-body` gets `opacity .55 → 1` as it nears center (containerAnimation, `start:'left 95%' end:'left 40%'`, scrub). Minimum opacity is .55 to keep contrast.

Panel layout (inside, grid 12 cols, padding 40px, bg `--ink-2`, border 1px `--rule-dark`, position relative, overflow hidden):
- Left (cols 1–6, flex column, justify space-between):
  - Top: giant index numeral `01` (display serif, 160px, color transparent with `-webkit-text-stroke: 1px var(--rule-dark)`; stroke color `rgba(243,240,231,.35)`), absolutely at top-right of left column; mono tag row: tier tag (decorative, tier colors in order allow, log, approve, block). Tag text `case 01`..`case 04`, tier-colored border. Then `kicker` (mono 12px uppercase on-ink-muted) and `period` (mono 12px).
  - Middle: `title` in display `--t-h3`, `summary` in body (on-ink, max 52ch).
  - Bottom: button `Open the trace` (outlined paper-border 1px `--on-ink`, padding 14px 20px; hover fills paper, text ink; has a `+` glyph that rotates 45° when open) and links row (each link as text-roll mono 13px underlined: `links[].label` with ↗ for external).
- Right (cols 7–12): metrics grid `2 x 2` (or `2 x 1` / `1 x 2` by count): each metric: value display `--t-num`-ish at `clamp(44px,5vw,80px)` in on-ink; label mono 12px uppercase on-ink-muted; cell has top border 1px `--rule-dark`, padding-top 16px. Below metrics: `stack` as chips: mono 12px, 1px border `--rule-dark`, padding 4px 8px, gap 8px, wrap. Chips are static here.

**Highlights sheet ("the trace")**: inside each panel, `.sheet` absolutely positioned `inset:0`, background `--paper`, color `--ink`, `transform: translateY(101%)`, `overflow-y:auto`, `data-lenis-prevent`, padding 40px, `role="region"`, `aria-label="<title> highlights"`, `inert` + `aria-hidden` when closed, id referenced by button `aria-controls`.
Sheet content: top row: mono label `the trace · <title>` left, close button `Close trace` right (outlined ink). Then `highlights` as an ordered list: each item grid `[56px number | text]`, number mono `01`, text body 18px, items separated by 1px `--rule`; item number's left border 3px solid in the tier cycle color (allow, log, approve, block, allow...) – flat marks. Below: the project links again (`links[].label`).
Open: button click → `gsap.to(sheet,{yPercent:... y:'0%'})` i.e. `translateY 101%→0` duration .7 (`--d-sheet`) `power3.inOut`; then `.sheet li` `opacity 0→1, y 20→0` stagger .07, duration .6 `expo.out`, delay .35. Button text `Open the trace` → `Close the trace`, `aria-expanded=true`, the `+` rotates 45°. Focus moves to the sheet's Close button. While a sheet is open, call `lenis.stop()` and disable snap (wheel inside sheet still works via data-lenis-prevent) and re-`start()` on close. Esc or Close or clicking button again closes: reverse `.5s power3.inOut`; focus returns to the opening button.
RM / no-JS pin fallback: sheet becomes an accordion (below).

**Mobile / tablet (<1000px) and RM**: no pin. Panels stack vertically (gap 24px) within the ink section, full width, padding 24px. Order inside panel: tag row, title, kicker/period, summary, metrics (2-col grid), stack chips, button, links. Button toggles an inline accordion `.sheet` (position static, paper bg, ink text, margin-top 16px): height `0 → auto` with GSAP (`duration .5, power3.inOut`), items fade-in stagger .05. RM: toggle instantly (`hidden` attribute). `aria-expanded`, `aria-controls` as above.
Mobile reveals: panel `y 40→0, opacity 0→1` 0.9 expo.out at `top 88%`; metrics count-up same trigger.

### 4.6 Other projects `#also`
Paper bg. Header `[LOG] also shipped`, h2 `The rest of the notebook.` (`--t-h2`).
Items: `projects.filter(p => !p.featured)` (7). Rendered as an **index ledger**.
Row (desktop, `h3` containing a `<button>` full-row, `aria-expanded`): grid columns `64px | 1fr | 280px | 160px | 40px`: index (`01`.. mono muted), title (display `--t-h4`), kicker (mono 12px uppercase muted), period (mono 12px), plus-glyph (CSS two 1px/14px lines; rotates 45° when open). Row height 72px min, top border 1px `--rule`, last row bottom border. Mobile (<720px): two lines: line 1 index + title (display 24px), line 2 kicker • period (mono 11px), plus glyph right aligned top; min-height 72px, tap target full width.
Hover (pointer devices): a `--paper-2` background layer `scaleX 0→1` origin left (.45s `--ease-out`), title `x 0→16px` (.45s), index color to tier color cycling (allow, log, approve, block, ...), Plus glyph rotates 90°. On leave reversed. Keyboard focus-visible does the same as hover (plus focus ring).
Expand: click toggles panel `.row-body` height `0 → auto` (GSAP `duration .6, power3.inOut`), content fades `opacity 0→1, y 12→0` (.5s, delay .15). Only one open at a time (accordion; previous closes simultaneously). Content layout (desktop grid, indented to col 2 start): left cols (62%): `summary` (body), then `highlights` as bullet list with `—` em-dash markers in tier color (omit the list when empty, as for `graphs`); right cols (38%): `stack` chips (outlined ink, mono 12px) and `links` (text-roll buttons with ↗). If `links` empty, show nothing (no placeholder).
Row `ScrollTrigger` reveal: each row `y 24→0, opacity 0→1`, .8s `expo.out`, stagger .06 (batch via `ScrollTrigger.batch`, `start:'top 90%'`), top rule scaleX draw per row.
RM: reveal none; accordion toggles instantly.

### 4.7 Record `#record` (experience + education)
Header `[APPROVE] the record`, h2 `The record.`
Layout desktop: two columns: cols 1–7 `Experience`, cols 8–12 `Education`, separated by gutter. Each column starts with mono label `Experience` / `Education` (muted, uppercase).
Experience timeline: vertical 1px ink line at left (x=0), entries offset 32px. Each entry: square node 9px on the line (paper fill, 1px ink border; fills `--approve` when entry reaches 60% viewport), `period` mono 12px, `role` display `--t-h4`, `org` body 500 with `location` muted after ` · `, then `points` as paragraphs (body, 16px, each separated by 12px; with `—` marker).
Education: each entry in a ruled block (top border 1px ink): `period` mono, `school` display `--t-h4`, `degree` body, `place` muted small, and `GPA <value>` in mono (`gpa`) preceded by label `GPA` (mono 12px muted). Label `GPA` is from the field name (acceptable).
Mobile: single column, Education after Experience.
Animations: timeline line `scaleY 0→1` (origin top) scrubbed across the experience column (`start 'top 70%'`, `end 'bottom 60%'`, scrub .5). Nodes fill on `onEnter`. Entries `y 28→0, opacity 0→1` expo.out .9 stagger .1. Education blocks rule draw + fade.
RM: all static, line fully drawn, nodes filled.

### 4.8 Skills `#skills` ("inspection")
Header `[ALLOW] toolkit`, h2 `What's in the toolbox.`
Layout: 4 rows (one per group), each row: left col (cols 1–3) group name (mono 12px uppercase), right (cols 4–12) chips flex-wrap gap 8px. Row top border 1px `--rule`, padding 24px 0.
Chip: body 500 15px, `padding: 6px 12px`, 1px border `--ink` at 40% opacity, text `--muted`, bg transparent, radius 0 (before inspection).
**Inspection animation** (tie-in): when a row enters (`top 80%`), a 2px vertical scan line (color `--allow`) sweeps left to right across the row over 1.4s `power2.inOut` (`x: 0 → rowWidth`). As the line passes each chip (computed from chip `offsetLeft` / row width => tween progress mapping via a timeline `tl.to(chip, {...}, position = (chip.offsetLeft/rowWidth)*1.4)`), the chip transitions over .25s: border `--allow`, text `--ink`, and a 6px square `--allow` appears before text (`width 0→6px`, margin). Final state remains (inspected = allowed). Rows trigger independently, scan line then fades. Chips on wrap lines: scan runs once across the full chips area but chips in line 2 trigger later via same mapping (use row-level `offsetLeft` across the container; for wrapped chips add `+ lineIndex * .3s`). Required implementation (use this one): stagger each chip's inspection by `0.04s` in DOM order plus scan line visual only.
Hover on chip (pointer): `translateY(-2px)` + border ink (.16s). No tooltip.
RM: chips shown in final inspected state, no scan line.

### 4.9 Contact `#contact`
Ink background section (`.on-ink`), padding as others. Header `[BLOCK] spam` with the tier text struck-through via `text-decoration: line-through` in `--block-d`, followed by `[ALLOW] you` in `--allow-d` (so the label reads: ~~[BLOCK] spam~~ [ALLOW] you).
Headline h2 (display, `clamp(52px, 11vw, 190px)`, line-height .92): line 1 `Say hello.` line 2 italic `It'll be allowed.` Left aligned, lines mask-reveal.
Below, grid: cols 1–7: the email as a giant link (`person.email`, display `clamp(28px, 5.4vw, 84px)`, word-break: break-all on mobile, underline 2px growing from left on hover `scaleX .. 0→1`) with text-roll hover and magnetic (4.9). Next to it/below: button `Copy address` (outlined on-ink, mono 13px); click copies to clipboard, button text → `Copied. Logged.` for 2s (`aria-live="polite"` region announces `Email address copied`), then reverts. Fallback if clipboard API fails: select text.
Cols 9–12 (stack on mobile): link list in display `--t-h4`: `GitHub`, `LinkedIn`, `Hugging Face` (with ↗), each row a ruled line (1px `--rule-dark`) with the arrow sliding `x 0→6px, y 0→-6px` on hover and the whole row text-roll. `person.location` and `person.status` in mono muted below.
Animations: headline line mask reveal (as hero), email `opacity/y`, link rows rules draw + stagger .08. 
Background tier hover on links: link row hover fills a tier-colored 2px underline left-to-right (colors cycle allow, log, approve).

### 4.10 Footer
On ink, border-top 1px `--rule-dark`, padding 32px var(--gutter), mono 12px on-ink-muted. Left: `© 2026 Pavan Praneeth Katakam`. Middle (hidden <720px): `Every request on this page was allowed.` Right: `Back to top ↑` button (text-roll; scrolls with lenis to 0; magnetic).
Last element: a row of the four tier colors as 4 flat 24x4px bars as a signature (static).

---------------------------------------------------------------------
## 5. Interactions shared

### 5.1 Custom cursor (pointer: fine and hover: hover, not RM)
Two elements appended to body, `pointer-events:none`, `position:fixed`, `z-index:200`, `top:0; left:0`:
- `.cur-dot`: 6px circle, `--ink` fill (on ink sections: `--paper`), follows pointer exactly (`gsap.quickSetter` x/y with `xPercent:-50,yPercent:-50`).
- `.cur-box`: 36px square, 1.5px border `--ink`, follows with lerp (`gsap.quickTo` duration .35, ease `power3.out`). Border color follows tier: nearest ancestor with `data-tier="allow|log|approve|block"` sets the box border to that tier color (tween .2s); default ink.
States (set on `pointerover` via delegation; tween `.35s expo.out`):
- Over `a, button, [data-cursor]`: box scales 1→1.6, background tier color at 12% alpha (rgba), dot scales to 0.5.
- Over elements with `data-cursor-label="Open"` (project panels buttons, ledger rows) the box widens: becomes a 64x28 label (mono 11px uppercase text inside, tier color) with text `OPEN` (rows) / `CLOSE` (when expanded) / `VISIT` (external links) / `COPY` (copy button). Use `width/height` tween, text opacity 0→1.
- - `mousedown`: box scale .85.
- Leaving window: both fade opacity 0.
Native cursor: hide with `html.has-cursor *{cursor:none}` only when cursor JS successfully initialised; elements stay focusable. Touch/coarse pointers and RM: not created, native cursor.
Do not use `mix-blend-mode`.

### 5.2 Magnetic
Elements with `data-magnetic` (hero buttons, nav `Email me`, contact email link, copy button, back-to-top): on `pointermove` within element bounds expanded by 40px, translate toward cursor: `x = (px - cx) * .3`, `y = (py - cy) * .3` clamped to ±14px, via `gsap.quickTo(el,'x',{duration:.5, ease:'power3.out'})`. On leave: `gsap.to(el,{x:0,y:0,duration:.8,ease:'elastic.out(1,.5)'})`. Inner label additionally offset by 40% of the same value for depth. Disabled for touch/RM.

### 5.3 Text-roll links (`data-roll`)
JS wraps the text of each `[data-roll]` into `<span class="roll"><span class="roll-a">Text</span><span class="roll-b" aria-hidden="true">Text</span></span>`. CSS: `.roll{display:inline-block; overflow:hidden; vertical-align:bottom; height:1.25em; line-height:1.25}` `.roll-a,.roll-b{display:block; transition: transform var(--d-med) var(--ease-out)}` implement as: wrapper `position:relative`, `.roll-b{position:absolute; left:0; top:100%}`; on `:hover/:focus-visible` both `transform: translateY(-100%)`. The roll-b copy is colored with the next tier color (cycling allow, log, approve, block by DOM index in its section) on paper sections; on dark sections `-d` variants. Per-letter stagger version (hero buttons, contact email only): split letters into spans; hover tween `yPercent 0 → -100` with `stagger .015` .45s `expo.out`. Reduced motion or touch: no roll, only color change.

### 5.4 Reveal system
Generic attributes: `data-reveal` (fade-up: `opacity 0→1, y 32→0`, .9s expo.out, trigger `top 86%`, once), `data-reveal="mask"` (line mask: `yPercent 110→0`), `data-stagger` on a parent staggers its children by .08. Rule elements `.rule` draw: `scaleX 0→1` 1.2s `power3.inOut`, once. Heading words in each h2 are wrapped in masks, `yPercent 105→0`, .9s, stagger .04, trigger `top 85%`. Initial hidden states are applied via GSAP `set` in JS (not CSS) except `.js [data-reveal]{opacity:0}` guarded by `@media (prefers-reduced-motion:no-preference)`.
Fail-safe: after 3s of load, any not-yet-revealed element in viewport is forced visible.

### 5.5 Focus & keyboard
All interactive elements are real `<a>`/`<button>`. Sheets and accordions: Enter/Space toggles, Esc closes sheets/menus. The pinned horizontal section is keyboard-reachable because panels are normal DOM; when a panel's child gets focus, scroll the page so that panel is centered: compute `st.start + (panelIndex/(n-1)) * (st.end - st.start)` and `lenis.scrollTo()` (or `window.scrollTo`). Hover-only information never exists without a focus equivalent.

### 5.6 Performance
Animate only `transform`, `opacity`, `clip-path`. `will-change: transform` only on track, chips and sheet during animation. Trace uses DOM (no canvas). Pause all loops offscreen. Images: none. No layout thrash: read geometry inside `invalidateOnRefresh` functions.

---------------------------------------------------------------------
## 6. Responsive rules

- Breakpoints: `<=720px` mobile, `721–999px` tablet (same as mobile layout except 2-col grids where noted), `>=1000px` desktop (pin enabled), `>=1400px` wide (content max 1360px).
- 360px safe: hero name at 52px, no horizontal overflow (`html,body{overflow-x:clip}`), chips wrap, email link `overflow-wrap:anywhere`, buttons full-width stacks, min tap target 44x44.
- Stats: 2x2. Ledger rows two-line. Record single column. Skills: group label above chips.
- Pin recalculation: `ScrollTrigger.matchMedia` / `gsap.matchMedia()` with conditions `(min-width:1000px) and (prefers-reduced-motion:no-preference)` for pin + cursor + magnetic; `(max-width:999px), (prefers-reduced-motion:reduce)` for stacked featured layout. Contexts revert cleanly on change.
- Hero trace at mobile: 260px, gate at 40%, chips 1–4 only.
- Touch: no cursor, no magnetic, no hover-dependent affordances (rows and buttons show plus glyphs always).

---------------------------------------------------------------------
## 7. Microcopy (exact)

| Place | Text |
|---|---|
| Skip link | `Skip to content` |
| Nav links | `Work` `Also` `Record` `Skills` `Contact` ; button `Email me` ; mobile `Menu` / `Close` |
| Hero buttons | `See the work`, `Email me` |
| Hero caption | `illustrative trace` |
| Hero scroll cue | `scroll` |
| Loader | `inspecting page…` → `verdict:` + `ALLOWED` |
| Section labels | `[LOG] the brief`, `[ALLOW] selected work`, `[LOG] also shipped`, `[APPROVE] the record`, `[ALLOW] toolkit`, `[BLOCK] spam` + `[ALLOW] you` |
| Section h2s | Featured: `Four things I'd show first.` ; Other: `The rest of the notebook.` ; Record: `The record.` ; Skills: `What's in the toolbox.` ; Contact: `Say hello.` / `It'll be allowed.` |
| Featured buttons | `Open the trace` / `Close the trace`; sheet label `the trace` ; sheet close `Close trace` |
| Row cursor labels | `OPEN`, `CLOSE`, `VISIT`, `COPY` |
| Featured HUD | `01 / 04` ; `scroll →` |
| Contact | `Copy address` → `Copied. Logged.` ; live region `Email address copied` |
| Footer | `© 2026 Pavan Praneeth Katakam` ; `Every request on this page was allowed.` ; `Back to top ↑` |
| Stat row labels | from CONTENT only |
| Education GPA | `GPA ` + `education[].gpa` |
| External link glyph | ` ↗` appended via CSS `::after`, aria-hidden; links open `target="_blank" rel="noopener noreferrer"` |
| Document title | `Pavan Praneeth Katakam — ML & AI Systems Engineer` ; meta description = `person.tagline` ; `theme-color` `#F3F0E7` |

---------------------------------------------------------------------
## 8. Animation index (quick reference)

| # | Name | Trigger | Targets | From → To | Dur / ease / stagger | RM |
|---|---|---|---|---|---|---|
| 1 | Loader | load (first visit per session) | ticks, counter, tag, curtain | ticks scaleX 0→1; counter 0→100; clip inset(0 0 0 0)→inset(0 0 100% 0) | ticks .22 / .14 stagger; counter 1.0 power2.inOut; wipe .8 power3.inOut | skipped |
| 2 | Hero name | after loader | h1 lines | yPercent 110→0, rotate 3→0 | 1.2 expo.out, .12 | static |
| 3 | Hero text | after name (-=.7) | meta, tagline words, status, buttons | opacity 0→1, y 12–16→0, words yPercent 100→0 | .6–.9 expo.out, .025–.1 | static |
| 4 | Trace draw | after hero text | trace container, rails | clip inset(0 100% 0 0)→inset(0); rails scaleX 0→1 | 1.1 power3.inOut; .08 | static frame |
| 5 | Trace loop | after trace draw | chips, gate ticks | see 4.3 | per chip ≈ 3.5s, starts every .95s; repeat w/ 1.5s delay | frozen |
| 6 | Hero scroll-out | scroll (hero) | h1, trace | y -12% / -40px | scrub .6 | none |
| 7 | Progress bar | scroll | 4 segments | scaleX 0→1 | no smoothing | still works |
| 8 | Nav hide/show | scroll direction | header | y 0↔-100% | .4 power3.inOut | none |
| 9 | Section head | `top 86%` | rule, label, h2 words | rule scaleX; words yPercent 105→0 | 1.2 power3.inOut; .9 expo.out .04 | static |
| 10 | Count-up | `top 85%` / panel left 80% | stats and metrics numerals | n 0→value | 1.6 power3.out, .12 | final |
| 11 | Pinned scroll | scroll in `.work` | track x, HUD, parallax numerals | x 0→-(scrollW-innerW+gutter) | scrub .6, snap | stacked |
| 12 | Sheet open | click/Enter | sheet, list items | translateY 101%→0; items y 20→0 | .7 power3.inOut; .6 expo.out .07 | instant accordion |
| 13 | Row hover/expand | hover; click | row bg, title, plus, body | bg scaleX 0→1; title x 0→16; height 0→auto | .45 ease-out; .6 power3.inOut | instant |
| 14 | Timeline | scroll scrub | line, nodes, entries | scaleY 0→1; nodes fill; y 28→0 | scrub .5; .9 expo.out .1 | static |
| 15 | Skill inspection | `top 80%` row | scan line, chips | line x 0→W; chip border/text → allow | 1.4 power2.inOut; chip .25 | final state |
| 16 | Cursor | pointer move | dot, box | follow; scale 1→1.6; label | quickTo .35 | off |
| 17 | Magnetic | pointer near | buttons/links | x,y ±14px | .5 power3.out; leave .8 elastic.out(1,.5) | off |
| 18 | Text-roll | hover/focus | link text | yPercent 0→-100 | .45 expo.out | color only |
| 19 | Menu | click | overlay, links | clip inset(0 0 100% 0)→inset(0); links yPercent 100→0 | .7 power3.inOut; .8 expo.out .07 | instant |
| 20 | Copy | click | button label | text swap + color flash | 2s revert | text swap only |

---------------------------------------------------------------------
## 9. Implementation notes for main.js (order)

1. `const C = {...}` (inlined content). Helpers: `el(tag, cls, html)`, `split words/letters`, `formatCount()`.
2. Render all sections into `<main>` (HTML shell in index.html holds only header, empty `<main>`'s section containers with ids, footer, loader, menu, cursor mount). Escape nothing needed (trusted content), but set text via `textContent` where possible.
3. Register plugins: `gsap.registerPlugin(ScrollTrigger)`. Detect `RM`, `isDesktop`.
4. Init Lenis (if !RM) and sync with ScrollTrigger.
5. Build `gsap.matchMedia()` contexts (pin, cursor, magnetic, stacked).
6. Run loader → hero intro → trace loop.
7. Set up reveals, counters, accordions, skills, nav, menu, progress bar, copy button.
8. `ScrollTrigger.refresh()` on `window.load` and after fonts ready (`document.fonts.ready.then(...)`).
9. Update `IntersectionObserver`-free: use ScrollTrigger for all observation.

External links: GitHub / LinkedIn / Hugging Face from `person`; project links from `projects[].links`. `mailto:` from `person.email`.

---------------------------------------------------------------------
## 10. Anti-slop checklist (reviewer)

- [ ] Background is warm paper `#F3F0E7`, not dark navy/black, except intentional ink sections (Featured, Contact, Menu, Loader).
- [ ] No gradients, blurs, glows, box-shadows, glass cards, blobs, orbs, particles, stars anywhere.
- [ ] Fonts are Instrument Serif + Hanken Grotesk + IBM Plex Mono; no Inter, no Space Grotesk, no system fallback visible.
- [ ] No emoji; only text glyphs `↗ ↑ ↓ →` and CSS-drawn plus.
- [ ] The four tier colors are the only accents; none is purple; no accent used as large fill.
- [ ] Hero is left-aligned name in three lines (no "Hi, I'm", no wave), with the live checkpoint trace; trace stops when offscreen.
- [ ] No typewriter effect (only the load-time blinking block bar, static after).
- [ ] No centered section layouts (only the mobile menu close control and spacing).
- [ ] Featured projects pin and scroll horizontally on desktop >=1000px; stack with accordion on mobile and under reduced motion.
- [ ] Each featured project's highlights open in the paper-inverse "trace" sheet via a button; Esc closes; focus returns.
- [ ] Count-ups preserve formatting (`0.990`, `1,111`, `1.2%`, `14.5 ms`, `~470`).
- [ ] Cursor, magnetic and text-roll exist on pointer-fine devices only; absent on touch and reduced motion.
- [ ] Every number, label and sentence comes from content.json or the microcopy table; no invented metrics. Trace chip texts are labeled `illustrative trace`.
- [ ] `prefers-reduced-motion`: no Lenis, no loader, no pin, no cursor, no tweens; final states shown; page fully usable.
- [ ] Keyboard: skip link, visible 2px focus ring on every control, menu focus trap, Esc handling, `aria-expanded` on all toggles, sheets `inert` when closed.
- [ ] Contrast: body text >=4.5:1 on both paper and ink sections; muted text uses `--muted` / `--on-ink-muted`; tier text on paper uses base tier hex, on ink uses `-d` hex.
- [ ] 360px: no horizontal scroll, name does not break mid-word, tap targets >=44px.
- [ ] Only transform/opacity/clip-path animated; no jank on scroll; offscreen loops paused.
- [ ] Semantic landmarks: header, main, sections with headings, footer; one h1.
