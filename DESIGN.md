---
name: 问名 · 青囊起名
description: A thread-shade card for choosing an explainable name.
colors:
  pine: "#14352c"
  on-pine: "#f4f2eb"
  flax: "#e4e3dc"
  sheet: "#f7f6f2"
  ink: "#1a1916"
  quiet: "#3e4a44"
  line: "#c8c6bc"
  wood: "#1b6b3a"
  fire: "#9e3428"
  earth: "#8a5a16"
  metal: "#5e584f"
  water: "#1a4a70"
typography:
  display:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.01em"
  title:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  body:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  sm: "2px"
  md: "3px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "28px"
components:
  button-primary:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.on-pine}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "#0e2821"
    textColor: "{colors.on-pine}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
---

# Design System: 问名 · 青囊起名

## Overview

**Creative North Star: "The thread shade card"**

The studio is the card a person uses to choose thread before anything is stitched. The ground is the cool inside of a cabinet, the header is one flat dye, and the five elements are wound bobbins whose thickness is the chart. A name is a pair of strands, root and wing, set in the same gothic as the form.

This replaces the cream-paper seal and the dark fortune temple. Daylight at a kitchen table decides the light ground. The page stays a form, a reading, and a list. The world contributes type, palette, density, and the bobbin.

**Key Characteristics:**

- One gothic, Noto Sans SC, ranked by size and weight.
- Pine dye owns the header and the primary action. Sheets stay light.
- Element color is data: wood, fire, earth, metal, water.
- A bobbin shows amount by how far the thread is wound, a doubled strand for 喜用, and a loose end when the hour is unknown.
- Controls are ordinary: tabs, fields, toggle buttons, a list, a dialog.

## Colors

The shell is one committed dye. The work sits on a separate light ply. Element dyes never decorate the chrome.

### Primary

- **Pine dye** (#14352c): Header, primary button, focus ring, selected toggle, score fill.
- **On pine** (#f4f2eb): Text and icons on the pine dye.
- **Pine hover** (#0e2821): Primary button hover.

### Secondary

- **Selection wash** (#d3e3da): Text selection. A pine-tinted wash, not a second brand color.

### Tertiary

- **Wood** (#1b6b3a), **Fire** (#9e3428), **Earth** (#8a5a16), **Metal** (#5e584f), **Water** (#1a4a70): The five element series only. Used for the bobbin thread, the pillar element label, and the 喜用 swatch.

### Neutral

- **Flax** (#e4e3dc): Page ground.
- **Sheet** (#f7f6f2): Form, reading, and dialog.
- **Ink** (#1a1916): Body text and spool flanges.
- **Quiet** (#3e4a44): Secondary text on sheet and flax. Tinted toward pine, not neutral gray.
- **Line** (#c8c6bc): Borders, barrel edges, table rules.
- **Placeholder** (#4d5b54): Input placeholders.

### Named Rules

**The Dye Stays in the Shell Rule.** Pine is full strength in the header and the primary button. Reading sheets stay light. Do not tint the sheet until the text fails.

**The Thread Is the Data Rule.** Element color appears on bobbins, pillar labels, and 喜用 swatches. It does not color headings, buttons, or the page ground.

## Typography

**Display / Body / Label:** Noto Sans SC, with WenQuanYi Micro Hei as the fallback. One family. Names are heavier, not a second face.

### Hierarchy

- **Display** (700, up to 1.9rem, line-height 1.15): The product name in the pine bar.
- **Headline** (700, 1.45rem to 2.15rem, line-height 1.25): The empty-state promise and “八个推荐名字”.
- **Title** (700, 2rem, line-height 1, tracking 0.04em): Given-name characters in the list. The open name uses the same family up to 3.25rem.
- **Body** (400, 1rem, line-height 1.6): Explanations. Measure stays near 38em.
- **Label** (700, 0.875rem): Field labels. Scores use tabular numerals.

## Layout

The page is one column under 960px and two columns from 960px: a 22.5rem form and a reading column, inside a 1120px measure. On a phone, before a result, the promise sits above the form and 起名 is fixed to the bottom. After a result, the form returns to normal flow and the reading follows it.

Space between fields is 12px. Space above “八个推荐名字” is larger than the space under it. The method band is four columns from 960px, stacked below that, with 28px between items and less space under each heading than above the next one.

## Elevation & Depth

Sheets are flat: a light ply on flax, separated by a 1px line. The only lifted surface is the name dialog.

**Shadow Vocabulary**

- Dialog (`box-shadow: 0 18px 40px rgb(20 53 44 / 0.18)`): the open name only. Offset downward, soft blur, pine-tinted.

## Shapes

Corners are 2px, nearly square. Toggles, inputs, and the dialog share that. Spool flanges are fully round discs (999px radius) so the bobbin is not a rounded progress pill. Borders are complete, never a stripe on one side. The doubled 喜用 wind is two strands with a gap, not a thicker bar.

## Components

### Buttons

Primary is pine fill, on-pine text, 44px tall. Hover darkens to #0e2821. Secondary is a sheet fill with a line border, 40px tall. Focus is a 2px pine outline, 2px outside the control. Disabled state is not used; an incomplete form reports an error instead of disabling 起名.

### Chips

Hour and style choices are toggle buttons. Resting state is a line border on the sheet. Pressed state is pine fill and on-pine text. Minimum height 36px, 32px on the dense hour row.

### Inputs

Text, date, and time fields are 44px tall, 1px #b7b5ab border, sheet fill, 16px type so a phone does not zoom. Placeholder is #4d5b54. Caret is pine. Error text is fire (#9e3428) and names what to fill in.

### Navigation

Two tabs, 新生儿 and 品牌, with an underline on the active tab. They switch the fields. They do not navigate away.

### Name row

A full-width button in a ruled list, not a card. Surname, then the given characters as equal cells split by a line. Pinyin, a two-line narrative, and 总分. Hover washes the row #e7f0eb.

### Bobbin

The five-element chart. Ink flanges, a flax barrel, and a wound thread whose width is the score relative to the strongest element. 喜用 doubles the strand. An unknown hour is a loose dashed end in the 时柱, not a sixth bobbin. The wind draws once, 680ms, ease-out. Reduced motion shows the final width immediately.

### Dialog

The open name. Sheet ground, pine scrim at 45% with no blur, max height 88vh, scroll inside. The name is the first line. Two given characters share one bordered pair. The five notes are thin pine tracks. Copy writes the name.

## Do's and Don'ts

### Do

- **Do** keep pine at full strength in the header and the primary button.
- **Do** keep element dyes on bobbins, pillar labels, and 喜用 swatches.
- **Do** show 喜用 as a doubled strand and a missing hour as a loose end.
- **Do** use Noto Sans SC for the form and the names.
- **Do** keep factual Chinese copy, including the limits of the calculation.

### Don't

- **Don't** put a kicker or tracked eyebrow above a heading.
- **Don't** use a cream ground, a display serif, or a cinnabar seal as the studio's identity.
- **Don't** paint the page as a fortune temple, with gold, dragons, or a dark ground.
- **Don't** draw the element chart as a row of plain progress bars. The flanges and the wound thread are the chart.
- **Don't** add claims the calculation does not make.
