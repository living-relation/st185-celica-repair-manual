---
name: ST185 Celica Workshop Library
description: Dark offline workshop library for the 1993 Celica GT-Four / All-Trac, with a repair-manual tab and an electrical-diagram tab.
colors:
  night-bay: "#0d1117"
  header-top: "#12181f"
  tool-panel: "#161b22"
  raised-panel: "#1c2330"
  seam: "#2b333f"
  shop-light: "#e6edf3"
  chalk: "#93a1b0"
  celica-red: "#e5484d"
  action-red: "#b4232a"
  ready-green: "#3fb950"
  link-blue: "#4493f8"
  variant-purple: "#bc8cff"
  diagram-amber: "#e3b341"
  chip-slate: "#21262d"
  active-rail: "#1b2735"
  active-rail-edge: "#264056"
  pdf-surround: "#3c4043"
  page-white: "#ffffff"
  mark-bg: "#5a4600"
  mark-fg: "#ffe08a"
  warn-bg: "#3a2b10"
  warn-fg: "#ffd88a"
  warn-line: "#5a451c"
  conflict-bg: "#1d1810"
  log-bg: "#0a0e14"
  log-fg: "#9fb0c0"
  mismatch: "#ff9a9e"
  ref-hover: "#182130"
  drop-active: "#141c28"
  chip-on-bg: "#3a2e0e"
  fit-hover: "#12251a"
  missing: "#55606c"
  engine-3sgte-bg: "#3a1416"
  engine-3sgte-line: "#5a1f22"
  engine-5sfe-fg: "#9fb0c0"
  engine-both-bg: "#2a1c3a"
  engine-both-line: "#43305f"
  engine-3sge-bg: "#3a2a14"
  engine-3sge-fg: "#f0c674"
  engine-3sge-line: "#5a431c"
  engine-4afe-bg: "#142e2a"
  engine-4afe-fg: "#8fd6c8"
  engine-4afe-line: "#1f4a42"
  torque-bg: "#12251a"
  torque-fg: "#7ee2a8"
  torque-line: "#1f4630"
  image-bg: "#2b2410"
  image-line: "#4a3d16"
  ref-bg: "#20262e"
  ref-fg: "#8899a8"
  book-bg: "#14233a"
  book-fg: "#8fbfff"
  book-line: "#25406a"
  green-on: "#06120a"
  thumb-empty: "#666666"
typography:
  body:
    fontFamily: "-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: "-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    letterSpacing: "0.3px"
  headline:
    fontFamily: "-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 700
  card-title:
    fontFamily: "-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "10px"
    fontWeight: 400
    letterSpacing: "0.8px"
  meta:
    fontFamily: "-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
  mono:
    fontFamily: "SFMono-Regular, Consolas, Liberation Mono, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 400
rounded:
  mark: "2px"
  badge: "5px"
  small: "6px"
  torque: "7px"
  control: "8px"
  count: "9px"
  card: "10px"
  chip: "14px"
spacing:
  hair: "2px"
  tight: "4px"
  snug: "6px"
  close: "8px"
  control: "9px"
  rail: "10px"
  group: "12px"
  card: "14px"
  pane: "16px"
  stack: "20px"
components:
  button-primary:
    backgroundColor: "{colors.action-red}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "7px 13px"
    typography: "{typography.card-title}"
  button-ghost:
    backgroundColor: "{colors.tool-panel}"
    textColor: "{colors.shop-light}"
    rounded: "{rounded.control}"
    padding: "7px 13px"
  button-toggle-on:
    backgroundColor: "{colors.action-red}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "8px 10px"
  button-toggle-on-electrical:
    backgroundColor: "{colors.ready-green}"
    textColor: "{colors.green-on}"
    rounded: "{rounded.control}"
    padding: "8px 10px"
  input-search:
    backgroundColor: "{colors.raised-panel}"
    textColor: "{colors.shop-light}"
    rounded: "{rounded.control}"
    padding: "9px 12px"
    typography: "{typography.body}"
  rail-item:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "8px 10px"
  rail-item-active:
    backgroundColor: "{colors.active-rail}"
    textColor: "{colors.shop-light}"
    rounded: "{rounded.control}"
    padding: "8px 10px"
  card-grid:
    backgroundColor: "{colors.tool-panel}"
    textColor: "{colors.shop-light}"
    rounded: "{rounded.card}"
  badge:
    backgroundColor: "{colors.chip-slate}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.badge}"
    padding: "2px 6px"
    typography: "{typography.mono}"
  chip:
    backgroundColor: "{colors.chip-slate}"
    textColor: "{colors.shop-light}"
    rounded: "{rounded.chip}"
    padding: "4px 9px"
  chip-on:
    backgroundColor: "{colors.chip-on-bg}"
    textColor: "{colors.mark-fg}"
    rounded: "{rounded.chip}"
    padding: "4px 9px"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
  tab-active:
    backgroundColor: "{colors.raised-panel}"
    textColor: "{colors.shop-light}"
    rounded: "{rounded.control}"
    padding: "8px 16px"
  ref-button:
    backgroundColor: "{colors.chip-slate}"
    textColor: "{colors.link-blue}"
    rounded: "{rounded.small}"
    padding: "5px 9px"
---

# Design System: ST185 Celica Workshop Library

<!-- impeccable:design-map -->
Name: ST185 Celica Workshop Library
Colors: primary: celica-red #e5484d; secondary: ready-green #3fb950; tertiary: variant-purple #bc8cff; neutral: night-bay #0d1117; primary: action-red #b4232a; secondary: link-blue #4493f8 (+7 more in the sidecar)
Fonts: -apple-system (body, title, headline, card-title, label, meta); SFMono-Regular (mono)
Type sizes: body 14px, title 15px, headline 17px, card-title 13px, label 10px, meta 12px, mono 11px
Spacing: hair 2px, tight 4px, snug 6px, close 8px, control 9px, rail 10px, group 12px, card 14px, pane 16px, stack 20px
Radius: mark 2px, badge 5px, small 6px, torque 7px, control 8px, count 9px, card 10px, chip 14px
North Star: "The Night Service Bay"
Rules:
- The Scan Stays Brightest Rule. Page previews sit on white.
- The Two-Tab Identity Rule. Repair uses Celica red for its active marks.
- The Flat Bench Rule. Resting cards, rails, and buttons have no shadow.
Elevation:
- Hover preview: 0 8px 30px rgba(0,0,0,.55)
- Suggestion list: 0 8px 24px rgba(0,0,0,.5)
Don't:
- Don't introduce a light page background for the library chrome.
- Don't give ordinary cards, rails, or buttons a drop shadow.
- Don't swap the repair and electrical identity colors.
- Don't restyle the embedded PDF.js viewer as if it were library chrome.
- Don't use monospace for ordinary labels and paragraphs.
Do:
- Do keep shared color, type, and chrome in the shared theme, using the night-bay palette and seam borders.
- Do keep page thumbnails on white, and keep the surrounding chrome on the dark panels.
- Do use Celica red for repair identity, action red for primary actions and the repair filter when it is on, and diagram amber for electrical identity.
- Do use the monospace stack for codes, counts, page numbers, file sizes, and build logs.
- Do keep resting surfaces flat, and use the two floating shadows only for previews and suggestion lists.
- Do keep the repair and electrical apps on the same rail, card, field, and button shapes.
Components (17): Buttons, Toggle Buttons, Inputs, Navigation, Cards, Badges, Chips, Jump Links, Primary Button, Ghost Button, Search Field, Rail Item, Grid Card, Status Badge, Electrical Chip, Shell Tab, Jump Link
Full: .impeccable/design-full.md (read a section when you need its detail)
