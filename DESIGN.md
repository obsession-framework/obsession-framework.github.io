---
name: Obsession
description: Docs and home page for a framework that compiles plain Java classes into full-stack web UI.
colors:
  bg: "#0b0d12"
  surface: "#12151c"
  surface-2: "#181c25"
  border: "#232836"
  border-strong: "#343b4d"
  border-hover: "#4a5266"
  text: "#e6e8ee"
  muted: "#9aa3b5"
  faint: "#7d8597"
  on-accent: "#ffffff"
  accent: "#6d4aff"
  accent-hover: "#7f60ff"
  accent-text: "#a796ff"
  accent-text-hover: "#c9bdff"
  syn-keyword: "#c4a7ff"
  syn-annotation: "#ffcb6b"
  syn-string: "#9ce39c"
  syn-type: "#7fd4ff"
  syn-number: "#ff9e7a"
  danger: "#ff8fa3"
  success-border: "#3f7a4f"
  terminal-bg: "#0e1016"
  terminal-text: "#c9ced8"
  notice-border: "#4d4330"
  notice-text: "#d9cdb2"
  preview-ink: "#111111"
typography:
  display:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "76px"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title-sm:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "19px"
    fontWeight: 600
    letterSpacing: "-0.015em"
  deck:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "15px"
    fontWeight: 500
  code:
    fontFamily: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "liga 0"
  code-sm:
    fontFamily: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.65
  code-label:
    fontFamily: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: "13px"
    fontWeight: 500
rounded:
  xs: "5px"
  inset: "6px"
  sm: "8px"
  button: "10px"
  md: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "48px"
  3xl: "72px"
  gutter: "40px"
  section: "152px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.button}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    padding: "0 22px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.on-accent}"
  button-copy:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  button-copy-hover:
    textColor: "{colors.text}"
  button-copy-done:
    textColor: "{colors.syn-string}"
  nav-badge:
    textColor: "{colors.muted}"
    typography: "{typography.code-label}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "6px 10px"
  nav-link-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
  install-line:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "8px 8px 8px 18px"
  code-window:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.md}"
    padding: "22px 24px"
  code-window-bar:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.faint}"
    typography: "{typography.code-label}"
    height: "46px"
  code-tab-selected:
    textColor: "{colors.text}"
    typography: "{typography.code-label}"
    padding: "0 14px"
  preview-pane:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.faint}"
    rounded: "{rounded.sm}"
  preview-page:
    backgroundColor: "{colors.text}"
    textColor: "{colors.preview-ink}"
    rounded: "{rounded.inset}"
    padding: "16px"
  feature-tab:
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "16px 18px"
  feature-tab-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-accent}"
  feature-chip:
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  step-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "26px 24px 28px"
  step-artifact:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.code-sm}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
  output-lang-tag:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.muted}"
    rounded: "{rounded.xs}"
    padding: "1px 7px"
  terminal:
    backgroundColor: "{colors.terminal-bg}"
    textColor: "{colors.terminal-text}"
    typography: "{typography.code-label}"
    padding: "16px 24px 20px"
  notice:
    textColor: "{colors.notice-text}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
  repo-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "28px"
  repo-card-hover:
    backgroundColor: "{colors.surface-2}"
  inline-code:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.xs}"
    padding: "0.1em 0.38em"
---

# Design System: Obsession

## Overview

**Creative North Star: "The Code Does the Talking"**

Obsession's home page is the category standard for a framework, played straight and built to the craft bar of bun.sh: a near-black ground, a centred headline, an install line, and a wide code window inside the first fold. The persuasion is the Java itself. Every claim on the page sits beside real code from the framework, a recreated preview of what that code renders, or a real compiler diagnostic. Decoration is limited to what a developer tool already looks like: windows, tabs, a terminal, a badge.

The system is dark, dense and quiet. Depth comes from three tonal steps of blue-black, edges are 1px borders, and a single violet carries every action. Geist sets all prose and UI; JetBrains Mono appears only where the reader is looking at code, a filename, an identifier or a version. The docs (Starlight) wear the same palette and faces so the hand-off from home page to guide does not jump.

Two directions were rejected and stay rejected: the railway-diagram build (track lines, enamel plates, Overpass) and generic hype (gradient blobs, glow halos, invented metrics or logos).

**Key Characteristics:**
- Near-black ground with two lifted surfaces, flat, no shadows.
- One violet accent: filled for the primary action, a lighter violet for text and indicators.
- Code windows with file tabs and no traffic-light dots, syntax in violet, amber, green, sky and coral.
- Geist for everything readable, JetBrains Mono strictly for code and identifiers.
- Motion only on tab change, and none under reduced motion.

## Colors

A cool blue-black field, neutral greys with a faint blue cast, one saturated violet, and a pastel syntax set that exists only inside code.

### Primary
- **Signal Violet** (#6d4aff): filled primary buttons, the brand mark's rounded square, the skip link and text selection. White text on it (about 5.1:1).
- **Signal Violet, lifted** (#7f60ff): primary button hover only.
- **Ink Violet** (#a796ff): links, the active-tab underline, the step numbers, the check marks in the install list, and the focus ring. Hover lifts it to #c9bdff.

### Neutral
- **Night Ground** (#0b0d12): page background; also the well behind step artifacts and the URL pill in the preview bar.
- **Panel** (#12151c): code windows, install line, cards, selected feature tab, inline code.
- **Panel Raised** (#181c25): window title bars, the copy button, the preview frame, hovered nav links and cards.
- **Hairline** (#232836) and **Hairline Strong** (#343b4d): container borders; strong for buttons, the badge, the selected feature and the preview frame. Hover borders step to #4a5266.
- **Paper Text** (#e6e8ee): primary text, and the light page inside the preview pane.
- **Muted** (#9aa3b5): decks, card body copy, nav links. **Faint** (#7d8597): metadata, inactive tabs, the install prompt, footer text.

### Syntax and status
- **Keyword** (#c4a7ff), **Annotation** (#ffcb6b), **String** (#9ce39c), **Type** (#7fd4ff), **Number** (#ff9e7a): Java tokens inside `.code` only.
- **Refusal Pink** (#ff8fa3): the wavy underline under refused code and the `OBS-*` code in the terminal, with a 12% tint behind the marked span.
- **Pre-1.0 Amber**: the notice uses a 6% amber tint (rgb(255 203 107 / 0.06)), a #4d4330 border, #d9cdb2 text and an amber (#ffcb6b) lead-in.
- **Copied Green**: the copy button turns to a #3f7a4f border with String-green text once copied.

### Docs theme (Starlight)
Dark: accent #8b7bff, accent-low #1d1640, accent-high #d3cbff, greys mapped from #e6e8ee down to #181c25, black #0b0d12. Light: accent #5b3df0, accent-low #e6e0ff, accent-high #2c1a8f, white text #0b0d12 on a #ffffff ground, greys from #181c25 to #f6f7f9.

### Named Rules
**The One Violet Rule.** Violet is the only hue outside code. Filled #6d4aff marks the action you should take; #a796ff marks links and state. Syntax colours stay in code (the copied state borrows String green), and amber and pink appear only as the pre-1.0 notice and the refusal.

**The No Gradient Rule.** Every fill is flat. No gradients, gradient text, blobs, glow halos or coloured shadows; the only translucency is the nav's blurred backdrop and the low-alpha tints of the notice and the refusal mark.

## Typography

**Display and UI font:** Geist (variable 100 to 900, self-hosted), falling back to system-ui. Tight negative tracking at display sizes and a single weight family give the page its compact, engineered voice.
**Code font:** JetBrains Mono (variable 100 to 800, self-hosted), ligatures off so `->` and `!=` read as typed.

### Hierarchy
- **Display** (700, clamp(42px, 6.6vw, 76px), line-height 1.04, -0.035em): the hero headline only.
- **Headline** (700, clamp(30px, 3.6vw, 44px), 1.1, -0.03em): section and CTA headings, centred over a 680px column.
- **Title** (700, clamp(24px, 2.4vw, 30px), 1.15, -0.025em): the refused-code heading.
- **Title small** (600, 19px, -0.015em): step card headings; feature names use 600 at 17px, -0.01em.
- **Deck** (400, clamp(17px, 1.5vw, 20px), 1.55, max 40em): the hero deck; section decks are 18px.
- **Body** (400, 17px, 1.6); **Body small** (15 to 15.5px) inside cards and features.
- **Label** (500, 15px for nav links; 600, 16px for buttons; 500, 13px for the copy button).
- **Code** (14px, line-height 1.7; 12.5px in step artifacts, install line and build.gradle; 13px for tabs, window titles and the terminal; 12px for the badge).

### Named Rules
**The Mono Means Code Rule.** JetBrains Mono sets code, filenames, repo names, identifiers, the version badge and the `gradle` prompt. Headings, labels, buttons and prose are Geist.

## Layout

Content sits in a 1200px wrap with a fluid gutter (clamp(20px, 4vw, 40px)). The hero is centred; the hero code window widens to 1040px and the install line to 920px. Sections open with clamp(96px, 12vw, 152px) of space and a centred head (max 680px, 48px below). Inside sections the rhythm is 4 / 8 / 12 / 16 / 24 / 48px gaps.

Grids: the feature explorer is 5fr / 7fr with the code window sticky at 88px; steps are three columns at 1fr / 1.6fr / 1fr with the middle card wider; the refused block is 4fr / 7fr; install is 4fr / 8fr; repos are two equal columns. Code panels in the hero split 1fr / 0.82fr between code and preview.

Breakpoints:
- **1100px** (721 to 1100px): the install line drops its `gradle` prompt.
- **960px**: explorer, steps, refused block and install split stack to one column; the explorer window stops being sticky.
- **860px**: the hero preview stacks under its code.
- **720px**: buttons go full width; the install line wraps; the feature list turns into a row of scrolling pill chips with descriptions hidden; repos go to one column; the nav keeps only its first link and hides the GitHub label; the badge shrinks to 11px; tabs tighten to 12px; code drops to 11.5px with 16px by 12px padding.

## Elevation & Depth

The system is flat. There are no `box-shadow` values anywhere. Depth is tonal: Night Ground, then Panel, then Panel Raised, separated by 1px hairlines. The sticky nav is the only layered surface (rgb(11 13 18 / 0.86) with saturate(140%) blur(12px)).

### Named Rules
**The Tonal Step Rule.** Lift a surface by moving one step up the bg / surface / surface-2 ladder and adding a hairline, never with a shadow.

## Shapes

Gently rounded rectangles throughout: 12px for windows, the install line and cards; 10px for buttons; 8px for the copy button, nav links, step artifacts, the notice and the preview frame; 6px for the preview's inner page; 5px for inline code and language tags; full pills for the badge, the preview URL and the mobile feature chips. Borders are always 1px solid. The mark is a violet rounded square (8 of 32 radius) holding a white ring and dot.

### Named Rules
**The No Line Motif Rule.** Lines exist only as edges of containers, the 2px active-tab underline, and the wavy refusal underline. Nothing connects one element to another: no track lines, connectors, flow arrows between cards, rules used as diagrams, or decorative strokes.

## Components

### Buttons
Solid, compact, confident.
- **Primary:** Signal Violet fill, white 16px/600 Geist, 48px tall, 0 22px padding, 10px radius, trailing arrow icon. Hover: #7f60ff, and the arrow nudges 3px right.
- **Secondary:** Panel fill, Hairline Strong border, Paper Text. Hover: Panel Raised, border #4a5266, white text.
- **Copy:** 34px tall, Panel Raised fill, Hairline Strong border, muted 13px/500 label with a 15px stroke icon. Hover lifts text and border; after copying it shows green text on a #3f7a4f border.
- Focus on everything: 2px Ink Violet outline, 3px offset.

### Navigation
A 64px sticky bar with a hairline bottom and blurred translucent ground. Left: the 28px mark and the 18px/700 wordmark. Then muted 15px links with 8px-radius hover chips. Right: the version badge (mono 12px, pill, Hairline Strong border, muted, reading "v0.3.4 · pre-1.0") and a GitHub link with its icon.

### Install line
A single-row Panel bar (12px radius, hairline) holding a faint mono `gradle` prompt, the dependency string in mono 13px scrolling horizontally without a scrollbar, and the copy button. A faint 14px requirements line sits under it.

### Code window (signature)
Panel body, hairline border, 12px radius, clipped. The 46px title bar is Panel Raised with a hairline bottom and holds either file tabs or a mono window title, plus an optional copy button at the right. No traffic-light dots. Tabs are mono 13px, faint, turning Paper Text when selected with a 2px Ink Violet underline inset 10px. Code is mono 14px/1.7 with 22px by 24px padding and thin scrollbars. An optional caption row (muted 14.5px, hairline top) explains the panel.

### Preview pane
Sits beside the code in the hero. A Panel Raised frame (Hairline Strong border, 8px radius) with a bar holding a dark pill URL (`localhost:8080/...`) and a faint "Preview" label. Inside, a 6px-radius inset page in Paper Text (#e6e8ee) shows the component exactly as the browser would draw it: system-ui text in near-black, browser-default buttons, inputs and checkboxes, because Obsession components set no styles of their own. The previews are live and interactive.

### Feature explorer
Vertical tabs at left, one code window at right that swaps panels. Each tab is a borderless 12px-radius block (16px by 18px) with a 17px/600 name and a muted 15px description; hover fills Panel, selection adds a Hairline Strong border and turns the name white. Below 720px the list becomes a horizontal row of pill chips (8px by 14px, hairline) showing names only. Each panel ends with an Ink Violet "Read it in the guide" link.

### Step cards
Three Panel cards with hairline borders and 12px radius, laid out as an ordered list. Each has a 19px heading whose number ("1.") is set in Ink Violet, muted body copy, and an artifact pinned to the bottom: a Night Ground well (8px radius, mono 12.5px) showing real code or an HTTP response.

### Output list
Inside the middle step: each output is a 15.5px/600 name, a mono 11.5px language tag (Panel Raised, hairline, 5px radius) and a muted description underneath.

### Refused code and terminal
A code window whose offending span is marked with a 12% pink tint and a 1.5px wavy Refusal Pink underline (5px offset). Under it, a terminal strip (#0e1016, hairline top, mono 13px/1.7) shows the muted `$ ./gradlew build` command, a muted file location, and the `OBS-*` code in bold Refusal Pink followed by the real message.

### Pre-1.0 notice
A 15px block with 14px by 16px padding and 8px radius on an amber tint, with a bold amber lead-in ("Obsession is pre-1.0.") and plain advice after it.

### Repo cards
Two Panel cards (28px padding, 12px radius, hairline). A mono 17px/700 repo name, muted description, and an Ink Violet call to action with an arrow at the bottom. Hover: Panel Raised with a strong border, and the arrow nudges.

### CTA and footer
The CTA is a centred headline, an 18px muted deck and the same two-button pair, above a hairline. The footer is a hairline-topped row: bold wordmark, muted links and a mono 12.5px version note at the right.

### Motion
Tab panels fade in and rise 4px over 0.28s on cubic-bezier(0.16, 1, 0.3, 1). Hover colour changes take 0.15s; arrow nudges take 0.25s on the same curve. Under `prefers-reduced-motion: reduce`, all animations and transitions are off and smooth scrolling is disabled.

## Do's and Don'ts

### Do:
- **Do** back every claim with real Obsession code, a recreated preview or a real `OBS-*` diagnostic.
- **Do** use Signal Violet (#6d4aff) fill for the single primary action in a group and Hairline Strong outlined Panel buttons for the rest.
- **Do** lift surfaces through bg (#0b0d12), surface (#12151c) and surface-2 (#181c25) with 1px hairlines (#232836, #343b4d).
- **Do** put code in a code window with file tabs or a mono title, 12px radius, and the five syntax colours.
- **Do** keep the preview's inner page in browser defaults on #e6e8ee, so it shows what the component really renders.
- **Do** state pre-1.0 plainly in the badge, the notice and the footer.
- **Do** turn every animation off under reduced motion.

### Don't:
- **Don't** use gradients, glow halos, blobs or shadows.
- **Don't** draw lines, connectors, track motifs or diagrams between elements; the railway build is rejected.
- **Don't** add traffic-light dots to code windows.
- **Don't** set headings, labels or prose in JetBrains Mono, or code in Geist.
- **Don't** add eyebrow or kicker labels above headings.
- **Don't** use syntax colours, amber or pink outside code, the copied state, the notice and the refusal.
- **Don't** invent metrics, users, testimonials, benchmarks or logos.
