---
name: Zolvion
description: IA para el negocio real — landing dark con acento naranja eléctrico y glassmorphism disciplinado.
colors:
  brand-orange: "#ff6b00"
  brand-orange-bright: "#ff8a33"
  brand-orange-deep: "#e65c00"
  night-900: "#05060d"
  night-800: "#0a0a1a"
  night-700: "#0f1024"
  night-600: "#141528"
  night-500: "#1a1c33"
  night-400: "#262944"
  foreground: "#f4f5fb"
  muted-foreground: "#a0a3b8"
  success: "#22c55e"
  whatsapp: "#25d366"
typography:
  display:
    fontFamily: "Funnel Display, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5.5vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Funnel Display, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  h3:
    fontFamily: "Funnel Display, Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Funnel Sans, Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  body-muted:
    fontFamily: "Funnel Sans, Inter, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  eyebrow:
    fontFamily: "Funnel Display, Inter, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.12em"
  button:
    fontFamily: "Funnel Display, Inter, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  sm: "0.5rem"
  md: "0.85rem"
  lg: "1.25rem"
  pill: "999px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "clamp(3rem, 6vw, 4.5rem)"
  section: "clamp(4rem, 8vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.brand-orange}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.brand-orange-bright}"
  button-ghost:
    backgroundColor: "rgba(255, 107, 0, 0.08)"
    textColor: "{colors.foreground}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "rgba(255, 107, 0, 0.18)"
    textColor: "{colors.brand-orange}"
  card-glass:
    backgroundColor: "rgba(255, 255, 255, 0.04)"
    rounded: "{rounded.lg}"
    padding: "1.75rem 1.5rem"
  badge-eyebrow:
    backgroundColor: "rgba(255, 107, 0, 0.10)"
    textColor: "{colors.brand-orange}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.95rem"
  badge-discount:
    backgroundColor: "rgba(255, 107, 0, 0.14)"
    textColor: "{colors.brand-orange}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.6rem"
  badge-recommended:
    backgroundColor: "{colors.brand-orange}"
    textColor: "#ffffff"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.85rem"
---

## Overview

Zolvion is a Spanish-first (ES default, EN mirror) landing page for an AI services company based in Colombia. The audience is non-technical PYME owners who are skeptical of "digital transformation" pitches. The visual job is to feel **built with care, not assembled from a template** — confidence through restraint, warmth through one decisive accent.

Aesthetic lane: **Linear / Vercel confidence + latin warmth**. Dark theme is not a default, it is the choice — the imagined visitor is reading the site at 9 pm on their phone after closing the shop, the tone matches that moment. The accent (`#ff6b00`) is load-bearing identity, not decoration; it carries CTAs, eyebrows, focus rings, and the single category color across hero, plans, and FAQ.

Glassmorphism is the material vocabulary, used **once per surface, never nested**. It is what separates Zolvion from the flat-bento-grid AI startup template. A glass card always has three signals: translucent gradient fill, top hairline highlight, backdrop blur + saturate. Strip any of those and it reads as a dark rectangle.

Color strategy: **Committed**. One saturated color (`#ff6b00`) carries roughly 30–40 % of attention across the site. Neutrals are tinted toward the brand hue (the `night-*` ramp is cool-blue, not pure grey, so the orange reads warmer by contrast).

## Colors

The palette is two ramps and one accent. Keep it that way — adding a third hue is the failure mode.

**Brand accent (load-bearing).** `--brand-orange #ff6b00` is the only chromatic color. Bright variant `#ff8a33` for hover; deep `#e65c00` reserved for pressed states. A glow `rgba(255, 107, 0, 0.35)` powers all halos (`--shadow-glow`, the WhatsApp orb, the featured plan card). Never paint backgrounds in pure orange except the primary CTA pill and the "Recomendado" badge — orange against orange neutralizes the signal.

**Surface ramp.** Six steps from `--night-900 #05060d` (deepest pit, used by the page background under section ambient orbs) up to `--night-400 #262944` (lifted surfaces). Base page is `--night-800 #0a0a1a`. Tinted toward blue, never neutral grey, so the orange hairline highlights pull warm tones forward through the glass.

**Foreground.** `#f4f5fb` for primary text; `#a0a3b8` for secondary. Both are slightly cool to keep contrast crisp against the orange accent. Avoid pure white — it punches a hole through the dark theme and breaks the "evening read" mood.

**Glass tokens.** `--glass-bg` is a 135° gradient stepping from 7 % white at top-left to 1.5 % at bottom-right; `--glass-border` is a 14 % white hairline that flips to `rgba(255, 107, 0, 0.45)` on hover (`--glass-border-hover`). The hover state is where the orange leaks into the surface — until then, the glass stays neutral.

**Status colors.** `--color-success #22c55e` and `--color-whatsapp #25d366` exist but are used sparingly (form validation, the floating WhatsApp orb). They are not part of the core palette.

## Typography

**Two families, committed weight contrast — Latinotype.** `Funnel Display` for everything display (titles, eyebrows, buttons, plan names, prices). `Funnel Sans` for everything body. Both via Google Fonts with `display=swap`. The previous pair (Inter + Space Grotesk) was retired because both names sit on impeccable's reflex-reject list — every other AI-generated landing ships them. Funnel comes from a Latin American foundry and earns the "calor latino" lane in PRODUCT.md instead of just naming it. System fallback `system-ui, sans-serif` is non-negotiable — the page must look correct before web fonts load.

**Scale is fluid for headings, fixed for UI.** Hero title uses `clamp(2.25rem, 5.5vw, 4rem)`, section titles `clamp(1.75rem, 3.5vw, 2.5rem)`. Prices, eyebrows, buttons, body — fixed rem so they stay on grid across viewports. The 1.4× ratio between display steps is committed, not flat.

**Eyebrow is a whole genre.** `0.78rem` Space Grotesk 600 weight, `0.12em` letter-spacing, uppercased, painted in `--color-accent`. Used at the top of every section. It is the single typographic element that signals "Zolvion section starts here" — never reuse the styling for anything else.

**Body line-height is generous.** `1.65` for body, `1.55` for muted body. Light text on dark needs more breathing room; tight line-height reads as cramped against the deep navy ground.

**Letter-spacing.** Display copy gets negative tracking (`-0.02em` on hero, `-0.01em` on h2). Buttons and eyebrows get positive tracking (`0.01em` and `0.12em`). This contrast — tight headlines, looser UI — is part of the voice.

## Elevation

Three layers, no more.

1. **Page floor.** `--color-background` `#0a0a1a` with two ambient color orbs per section (one orange top-right, one violet bottom-left) painted via `::before` / `::after` radial gradients at 16–22 % opacity. They are what give the dark surface motion when you scroll; without them the page reads as flat black.

2. **Glass card.** Translucent fill (`--glass-bg`) + 1 px hairline border + `backdrop-filter: blur(28px) saturate(180%)`. The saturate is the trick — without it the blur reads as a darker rectangle because the underlying surface is already dark. With saturate(180%) the orange/violet ambient orbs bleed through the glass and make the frosted effect register.

3. **Top edge highlight (`.glass::after`).** A 1 px linear gradient from 28 % white at top edge to 0 % at 70 % down the card, masked to the border only. This is the single strongest "glass" cue — without it, glass cards read as dark cards. Never strip it.

**Shadows are layered, never single.** `--shadow-glass` stacks: 1 px white inset on top (simulated catching light), 1 px black inset on bottom (simulated bottom rim), then 8 px / 28 px / 32 % black drop. Hover (`--shadow-glass-hover`) intentionally **shortens** the drop and adds an orange ring + 32 px orange glow. The lift is communicated by the orange, not by a deeper shadow that would darken neighboring cards through the grid gap.

**Z stacking.** `--shadow-glow` (`0 0 48px brand-orange-glow`) is reserved for the WhatsApp floating orb and the featured pricing plan. Spreading it onto more elements dilutes the signal.

## Components

**Button.** Single shape — pill (`border-radius: 999px`), `48px` min-height, `0 1.5rem` horizontal padding, Space Grotesk 600. Two variants: `btn-primary` (solid `--brand-orange` background, white text, transforms to `--brand-orange-bright` on hover) and `btn-ghost` (8 % orange-tinted background, 55 % orange border, foreground text — designed to NOT mimic into the glass on dark surfaces; on hover the fill jumps to 18 % and text shifts to `--color-accent`). Trailing `arrow-right` icon translates `+4px` on hover via `:global(svg) { transition: transform 250ms ease-out }`. Never invent a third variant for "secondary CTA" — use ghost.

**Glass card** (`.glass` / `.glass-interactive`). Default: translucent gradient fill, hairline border, top-edge highlight via `::after`, 1.25 rem radius. Interactive variant adds `translateY(-4px)` lift on hover plus the orange-ring shadow swap. Cards hold their own stacking context (`position: relative; z-index: 1`) so hover lift doesn't require promoting the whole grid. Padding is component-controlled via `padding="sm"|"md"|"lg"` on the `<GlassCard>` wrapper.

**Eyebrow** (`.eyebrow`). The pill that introduces every section. Glass background, full hairline border, accent text, all-caps with `0.12em` tracking. Width hugs content; centered above section titles when the section uses centered hero layout, left-aligned when the section uses left-stack.

**Section header.** `<SectionHeader eyebrow title subtitle align>` renders eyebrow → h2 → subtitle stack with consistent `clamp()` margins. It is the only way new sections introduce themselves — do not hand-roll a header.

**Plan card** (`ChatbotPlans`). Specialized glass card with: top floating "RECOMENDADO" badge (absolutely positioned, does not push content), top-right discount badge (also absolute), name + subtitle, price block (regular struck-through → founder price huge → "primeros 6 meses" muted), eight-bullet feature list with `check` icons, full-width CTA at the bottom pinned via `margin-top: auto`. Featured plan (WhatsApp) uses `btn-primary`; the other two use the boosted ghost variant. Equal-height enforced via `min-height: 640px` at ≥880 px viewport.

**FAQ card.** Native `<details>/<summary>` with explicit `height` JS animation (not `grid-template-rows` — that interpolates inconsistently across browsers). Question line uses display 0.98 rem; chevron in 28 px circular pill, top-right; answer reveals with subtle gradient divider above.

**Icons.** Lucide-style SVGs inline via `<Icon name size stroke class>`. 17 icons available — no emojis anywhere in the UI, ever. Icon stroke matches text color in context; only `check` and explicit `accent` icons paint orange.

**Badges.** Three flavors only: discount pill (top-right of plan cards), recommended pill (centered above featured plan), eyebrow pill (sections). Never invent a fourth.

## Do's and Don'ts

**Do**

- Reference design tokens from `src/styles/variables.css`. If a value isn't there, add it as a token before using it.
- Use the `data-reveal` + `style="--i: N"` pattern for scroll reveals — the global IntersectionObserver in `BaseLayout.astro` handles staggered entrance for free.
- Add new visible text in **both** `i18n/es/common.json` and `i18n/en/common.json`. The build does not validate parity, so missed keys ship silently.
- Mirror new sections in **both** `pages/index.astro` and `pages/en/index.astro`, plus `Header.navItems` and `Footer.navLinks`.
- Use `<GlassCard>` instead of hand-rolling another glass card. New padding sizes go on the component as a prop, not as a one-off class.
- Keep section ambient orbs (the orange/violet `::before`/`::after` radial gradients). They are what makes the dark surface feel alive — strip them and the page goes flat.
- Respect `prefers-reduced-motion`. The variables file already collapses durations to 0 ms; component-level animations must check the media query before doing anything custom.

**Don't**

- Don't hardcode hex values in component styles. Tokens or nothing.
- Don't ship emojis in the UI. Use the `<Icon>` component. The 17 icons cover every current need.
- Don't nest glass cards. One layer of glass per surface, never glass-on-glass.
- Don't use `background-clip: text` with gradients (gradient text). Emphasis through weight, size, or solid accent color only.
- Don't add `border-left: 4px solid orange` style side-stripe accents on cards or list items. Use full border or background tint.
- Don't introduce a second accent color. The palette is committed to one orange. If a design needs a second hue, the design is wrong, not the palette.
- Don't add a dashboard-style "hero metric" template (big number + tiny label + supporting stat). The hero stats block already lives there; one is the limit.
- Don't ship reviews or testimonials with placeholder names ("Cliente Anónimo", "John Doe"). The Reviews section stays commented out until real material exists.
- Don't write display fonts into form inputs, table cells, or button labels in non-CTA contexts. Space Grotesk is for display, not for UI noise.
- Don't use em dashes ( — ) or `--` in copy. Commas, colons, parentheses, periods.
- Don't animate CSS layout properties (`width`, `height` outside the FAQ pattern, `margin`, `padding`). Animate `transform` and `opacity`.
