# Advanced Animation System — A&D Foods

## Overview

Add elegant, subtle animations to the A&D Foods seafood website using pure CSS keyframes + vanilla JS. No external libraries. The animations enhance the premium brand feel without being flashy.

## Architecture

### New Files

| File | Purpose |
|------|---------|
| `css/animations.css` | All `@keyframes`, animation utility classes, ambient effect styles |
| `js/animations.js` | Scroll observer orchestration, counter animations, stagger sequencing, parallax, split-text |

### Modified Files

| File | Change |
|------|--------|
| `css/variables.css` | Add animation design tokens (durations, easings) |
| `css/components.css` | Add animated underline for links, button hover enhancements |
| `index.html` | Add `data-` attributes, link new CSS/JS files |
| All other `.html` files | Add `data-` attributes where needed, link new CSS/JS files |

### Animation Design Tokens (added to `variables.css`)

```css
--duration-instant: 100ms;
--duration-fast: 250ms;
--duration-base: 500ms;
--duration-slow: 800ms;
--duration-slower: 1200ms;

--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

The `ease-out-expo` curve produces an elegant deceleration — fast start, graceful finish — ideal for entrance animations.

---

## 1. Hero Entrance Animations

### Split-Text Title Reveal

The homepage hero `<h1>` gets a word-by-word clip reveal:

- JS wraps each word of the title in `<span class="hero__word">` at page load
- Each word slides up from behind a `clip-path` mask
- Staggered delay: word N gets `animation-delay: calc(N * 120ms)`
- Total sequence completes in ~800ms
- Uses `@keyframes clip-reveal-up`: `clip-path: inset(100% 0 0 0)` → `clip-path: inset(0 0 0 0)` + `translateY(100%)` → `translateY(0)`

### Subtitle & CTA Stagger

After the title finishes (~800ms delay):

- `.hero__subtitle` fades up with `opacity 0→1` and `translateY(20px→0)`, delay 800ms
- `.hero__actions .btn` elements fade up with 200ms stagger between them, starting at 1000ms
- All driven by CSS with `animation-delay` set via JS after measuring word count

### Hero Parallax

- `.hero__bg` moves at 0.3× scroll speed via `transform: translateY()`
- Scroll listener with `requestAnimationFrame` throttling
- Maximum displacement: 60px (capped)
- Only active when hero is in viewport
- Subpage heroes (`.page-hero`) do NOT get parallax

---

## 2. Scroll-Triggered Reveals (Enhanced)

### Animation Variants

The `[data-reveal]` attribute supports values:

| Value | Effect | Use case |
|-------|--------|----------|
| (none / `"fade-up"`) | `opacity 0→1`, `translateY(20px→0)` | Default — current behavior upgraded |
| `"fade-left"` | `opacity 0→1`, `translateX(-30px→0)` | Split layout left content |
| `"fade-right"` | `opacity 0→1`, `translateX(30px→0)` | Split layout right content |
| `"scale-up"` | `opacity 0→1`, `scale(0.95→1)` | Cards, category cards |
| `"clip-up"` | `clip-path: inset(100% 0 0 0)→inset(0)`, no translate | Section titles, headers |

Backward compatible: `[data-reveal]` without a value defaults to `fade-up`.

### Staggered Groups

`[data-reveal-group]` container makes its direct children stagger:

- JS assigns `--stagger-index: 0, 1, 2, ...` as inline style on each child
- CSS: `animation-delay: calc(var(--stagger-index) * 80ms)`
- Applied to product grids, stat card rows, footer columns
- Only children that also have `[data-reveal]` get the stagger

### Enhanced Observer

- Configurable threshold: `data-reveal-threshold="0.3"` (default: 0.1)
- Mobile root margin adjustment: trigger 20px earlier on screens < 768px
- Still unobserves after first reveal (no repeat)
- Respects `prefers-reduced-motion: reduce` — all scroll reveals are instant

---

## 3. Micro-Interactions & Counters

### Stat Counter Animation

Elements with `[data-count]` attribute animate their numeric content from 0 to target:

- `[data-count]` value is the target number (e.g., `data-count="1994"`)
- `[data-count-suffix]` for appended text like `+` (e.g., `data-count-suffix="+"`)
- `[data-count-prefix]` for prepended text like `$`
- Animation duration: ~2000ms with ease-out-quart curve
- Uses `requestAnimationFrame` loop
- Triggers once when element scrolls into view
- Applied to `.stat-card__number` elements on homepage

### Animated Link Underlines

- Nav links (`.nav-list a`) and card links (`.card__link`, `.category-card__link`) get a `::after` pseudo-element underline
- `scaleX(0)→scaleX(1)` on hover with `transform-origin: left`
- Transition: `transform var(--duration-fast) var(--ease-out-expo)`
- Color: `currentColor` with 2px height

### Button Enhancements

- Hover: `scale(1.02)` transform (in addition to existing `scale(0.98)` on active)
- Click ripple: `::before` pseudo-element positioned at click coordinates, scales from 0→1 with opacity 1→0 over 600ms
- Ripple is white at 0.2 opacity, `border-radius: 50%`, pointer-events: none

### Card Entrance

- `.card` and `.category-card` default to `data-reveal="scale-up"`
- The scale-up reveal (0.95→1.0) feels more premium than fade-up for cards

---

## 4. Ambient Motion Effects

### Hero Gradient Shift

- `.hero__overlay` gets a subtle animated gradient using `@keyframes gradient-shift`
- Shifts hue by ~5deg over 15 seconds, infinite loop, `alternate` direction
- Almost imperceptible consciously but adds life to the hero

### Floating Accent Elements

- Small decorative circles (6-10px diameter) with `position: absolute` in hero and CTA banner
- CSS `@keyframes float`: `translateY(-20px)` ↔ `translateY(20px)`, 6-10s cycle, `alternate`
- Very low opacity: `rgba(94, 234, 212, 0.08)` (teal-300 at 8%)
- 3-5 elements per section, positioned at various offsets
- No JS — pure CSS animations
- Primary floaters via pseudo-elements (`.hero::before`, `.hero::after`, `.cta-banner::before`, `.cta-banner::after`) — up to 2 per section
- Additional floaters: small `<span class="hero__floater">` elements added in HTML inside hero and CTA sections (1-3 extra per section, absolutely positioned)

### Gold Divider Reveal

- `.gold-divider` elements animate from `width: 0` to `width: 60px` when scrolled into view
- Uses `[data-reveal]` with a custom CSS rule: `@keyframes expand-width`
- Duration: 800ms with `--ease-out-expo`

### Section Background Wipe

- Dark sections (`.bg-navy`, `.cta-banner`, `.about-global`) get a subtle clip-path wipe on scroll-into-view
- `clip-path: inset(0 0 100% 0)` → `clip-path: inset(0 0 0 0)` over 800ms
- Applied via `[data-reveal="clip-up"]` on the section wrapper
- Gives a sense of "unveiling" premium content

---

## Accessibility

All animations respect `prefers-reduced-motion: reduce`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Scroll reveals are instant (no fade/slide), counters show final values immediately, parallax is disabled.

---

## Performance Considerations

- All transforms use `transform` and `opacity` only — composited on GPU, no layout/paint triggers
- Parallax uses `requestAnimationFrame` with visibility check (pauses when hero offscreen)
- Scroll observer uses `requestAnimationFrame` throttling pattern (same as existing nav.js sticky header)
- Counter animation uses `requestAnimationFrame` loop with no DOM writes during animation
- Floating elements are pure CSS — zero JS cost
- No `will-change` properties needed since modern browsers auto-promote composited layers

---

## Pages Affected

| Page | Animations Added |
|------|-----------------|
| `index.html` | Hero split-text, parallax, staggered stats, ambient float, gradient shift, gold divider |
| `about.html` | Timeline stagger, stat counters, section wipes, gold dividers |
| `products.html` | Staggered category cards, gold divider |
| `kitchen.html` | Recipe card scale-up reveals, gold dividers |
| `careers.html` | Position card reveals, gold dividers |
| `contact.html` | Fade-left/right split, gold divider |
| `products/*.html` | Sub-nav pills, spec table fades, gold dividers |