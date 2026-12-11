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

## Overview

**Creative North Star: "The Night Service Bay"**

This is a dark workshop tool for reading factory manuals beside the car. The page scan is the bright object. The chrome around it stays low, dense, and quiet so a technician can search, filter, and jump without the interface competing with the printed page.

The shell is one dark column: a short header, two tabs, then the active app. Repair Manual marks itself with Celica red. Electrical marks itself with diagram amber, and uses ready green when a car filter is on. Shared surfaces, borders, and type come from one stylesheet, so both apps feel like the same bench.

The look is flat and bordered. Depth shows up only when something floats above the page: a hover preview, or a search suggestion list. PDF.js keeps its own viewer chrome inside the page pane. That viewer is a reading surface, not a second product style.

**Key Characteristics:**
- Dark bay surfaces with one-pixel seam borders and almost no shadow.
- Celica red for the repair identity. Action red for the main action and the repair filter when it is on. Diagram amber for the electrical identity.
- Compact system type, with monospace reserved for codes, counts, page numbers, and build logs.
- White page thumbnails sitting on dark cards, so the scan stays the brightest thing on screen.

## Colors

A cool dark palette with a small set of status colors. Most of the screen is night bay, tool panel, and raised panel. Color is used to name a state or a category.

### Primary
- **Celica red** (#e5484d): The car name in the repair header and the repair tab marker.
- **Action red** (#b4232a): The fill behind white text on the main action button and on the repair car-filter when it is on, dark enough for that text to stay readable.

### Secondary
- **Diagram amber** (#e3b341): The electrical identity. It colors the electrical car name, the active rail marker, card hover borders, chips that are on, feature numbers, and location codes.
- **Link blue** (#4493f8): Links, search focus borders, repair rail markers, card hover borders in the repair app, and jump-link text.
- **Ready green** (#3fb950): Fit, success, the selected car name, torque captions, and the electrical car-filter when it is on.

### Tertiary
- **Variant purple** (#bc8cff): Shared-engine and variant badges.
- **Mismatch rose** (#ff9a9e): A car or circuit that does not fit, and the 3S-GTE badge text.

### Neutral
- **Night bay** (#0d1117): Page background.
- **Header top** (#12181f): Top of the header gradient, fading into night bay.
- **Tool panel** (#161b22): Rail, cards, and ghost buttons.
- **Raised panel** (#1c2330): Search fields, selects, section bars, and the active tab.
- **Seam** (#2b333f): Borders, scrollbar thumb, and quiet dividers.
- **Shop light** (#e6edf3): Primary text.
- **Chalk** (#93a1b0): Secondary text, rail labels, and metadata.
- **Chip slate** (#21262d): Count pills, badges, and jump links.
- **Active rail** (#1b2735) with edge (#264056): The selected rail item.
- **PDF surround** (#3c4043): The pane behind the embedded viewer.
- **Page white** (#ffffff): Thumbnail backgrounds, so scans read as paper.
- **Mark** (#5a4600 on #ffe08a): Search-hit highlighting.
- **Warning** (#3a2b10 background, #ffd88a text, #5a451c border): The plain-file warning bar.
- **Conflict** (#1d1810): Upload conflict panels and the electrical coverage banner.

### Named Rules
**The Scan Stays Brightest Rule.** Page previews sit on white. Chrome stays on the dark panels around them.

**The Two-Tab Identity Rule.** Repair uses Celica red for its active marks. Electrical uses diagram amber for the same marks, and ready green for its filter-on state.

## Typography

**Body Font:** the platform UI sans (`-apple-system`, Segoe UI, Roboto, Helvetica, Arial, sans-serif)
**Label / Mono Font:** `SFMono-Regular`, Consolas, Liberation Mono, Menlo, monospace

The type is compact shop labeling. There is no separate display face. Weight and a small size step do the hierarchy work.

### Hierarchy
- **Title** (700, 15px, 0.3px tracking): The shell and app names in the header.
- **Headline** (700, 17px): The open section or circuit title.
- **Card title** (600, 13px, line-height 1.3): Grid card names and primary button text.
- **Body** (400, 14px, line-height 1.5): Default interface text and the search field.
- **Meta** (400, 12px, or 11px on card subtitles): Stats, hints, and secondary lines, usually in chalk.
- **Label** (400, 10px, 0.8px tracking, uppercase): Rail group names and similar quiet headings. Card headings use 12px, uppercase, 0.6px tracking, in chalk.
- **Mono** (400, 11px, sometimes 10px on badges): Counts, page codes, file sizes, and the build log.

## Layout

The window is a full-height column that does not scroll as a page. The header stays put. Below it, a left rail and a main pane share the remaining height, and each pane scrolls on its own.

The rail is 206px wide, with 8px padding. At 900px and below it narrows to 150px. The section grid uses `repeat(auto-fill, minmax(176px, 1fr))` with a 14px gap and 14px padding around the grid. Cards keep a 17/22 thumbnail, matching a portrait manual page.

The detail view splits the page viewer and the info pane. The viewer takes about 1.7 shares of the width. The info pane is 400px. At 900px and below the split stacks, the viewer becomes 58vh tall, and the info pane takes the full width.

The shell bar is 44px tall. Its keyboard hint hides at 760px and below, and the long product name shortens with it.

Spacing stays tight: 8px to 10px inside controls, 9px between toolbar items, 14px between cards, and 16px at the header edges. The add-manuals column is capped at 760px and centered.

## Elevation & Depth

The interface is flat. Panels separate by background step and a one-pixel seam, not by shadow. A selected rail item also draws an inset 3px marker on its left edge: link blue in the repair app, diagram amber in the electrical app. An active shell tab draws an inset 3px marker on its top edge, using that tab's identity color.

Shadows are reserved for things that float above the page.

### Shadow Vocabulary
- **Hover preview** (`0 8px 30px rgba(0,0,0,.55)`): The fixed page preview that follows a jump link.
- **Suggestion list** (`0 8px 24px rgba(0,0,0,.5)`): The replace-page search results that open under the field.

### Named Rules
**The Flat Bench Rule.** Resting cards, rails, and buttons have no shadow. A shadow means the element is floating.

## Shapes

Corners are modest and consistent. Controls, rail items, fields, and tabs use a gently curved edge (8px). Cards, drop zones, banners, and the hover preview use a slightly rounder edge (10px). Tabs are rounded only on the top corners, so they sit on the bar like folder tabs.

Badges use a tighter corner (5px). Jump links and location hits use 6px. Torque preview cards use 7px. Count pills use 9px. Electrical chips are fully pill-shaped (14px). Search marks use 2px. Borders are 1px seam lines. The drop zone uses a 2px dashed seam that turns link blue while a file is dragged over it.

## Components

### Buttons
The main action is an action-red button with white text, 7px by 13px padding, and 8px corners. Hover brightens it slightly. A disabled button drops to 45% opacity and stops brightening. The ghost button uses the tool panel, a seam border, and shop-light text. Reload after a rebuild uses the same button shape filled with ready green.

### Toggle Buttons
Filter and choice buttons look like selects: raised panel, seam border, 8px by 10px padding, 8px corners. When the repair car filter is on, the button fills with action red and white text. When the electrical car filter is on, it fills with ready green and dark green text (#06120a).

### Inputs
The search field grows to fill the toolbar, with a 220px minimum width, raised-panel fill, seam border, 9px by 12px padding, and 8px corners. Focus removes the outline and turns the border link blue. Electrical mini filters use the same idea at 12px type, 7px corners, and an amber focus border. Selects match the toggle buttons.

### Navigation
Shell tabs are 13px, weight 600, with a small colored dot. The repair dot is Celica red. The electrical dot is diagram amber. The active tab uses the raised panel, a seam border, and the inset top marker.

Rail items are full-width, left aligned, chalk text, 13px, with 8px corners. Hover uses the raised panel and shop-light text. The active item uses the active-rail fill, the active-rail edge, and the inset left marker. Counts sit in a mono pill on chip slate.

### Cards
A grid card is a tool-panel tile with a seam border and 10px corners. Hover turns the border link blue in the repair app, or diagram amber in the electrical app, and lifts the card by 2px over 0.12s. The thumbnail area is white. Metadata sits below in 8px by 10px padding.

Info cards use the same panel and 10px corners. Their heading is a raised-panel strip with a bottom seam. Torque preview cards are white, 104px wide, with 7px corners, a green hover border, and a mono green caption.

### Badges
Badges are mono, 10px, with 2px by 6px padding and 5px corners. Each engine or status badge has its own dark fill, tinted text, and matching border, listed in the color tokens. A page code badge uses chip slate and chalk text.

### Chips
Electrical edition and variant chips are pill-shaped, 12px, with chip-slate fill and a seam border. Hover turns the border diagram amber. The selected chip uses the dark amber fill (#3a2e0e), an amber border, and mark-gold text. A disabled chip drops to 45% opacity.

### Jump Links
Related-page links are chip-slate buttons with link-blue text, 5px by 9px padding, and 6px corners. Hover turns the border link blue and the fill a dark blue (#182130). A missing target stays chalk, with a dashed border, and does not respond to hover. An approximate target also uses a dashed border.

## Do's and Don'ts

### Do:
- **Do** keep shared color, type, and chrome in the shared theme, using the night-bay palette and seam borders.
- **Do** keep page thumbnails on white, and keep the surrounding chrome on the dark panels.
- **Do** use Celica red for repair identity, action red for primary actions and the repair filter when it is on, and diagram amber for electrical identity.
- **Do** use the monospace stack for codes, counts, page numbers, file sizes, and build logs.
- **Do** keep resting surfaces flat, and use the two floating shadows only for previews and suggestion lists.
- **Do** keep the repair and electrical apps on the same rail, card, field, and button shapes.

### Don't:
- **Don't** introduce a light page background for the library chrome. The bay stays dark so the scans stay brightest.
- **Don't** give ordinary cards, rails, or buttons a drop shadow.
- **Don't** swap the repair and electrical identity colors.
- **Don't** restyle the embedded PDF.js viewer as if it were library chrome. It keeps its own reading controls inside the page pane.
- **Don't** use monospace for ordinary labels and paragraphs. It marks codes and measurements.
