---
name: 问名 · 青囊起名
description: A yellow wayfinding board for choosing an explainable name.
colors:
  yellow: "#ffcf00"
  ink: "#121212"
  paper: "#fff6d0"
  quiet: "#3a2c00"
  signal: "#ffe58a"
  field: "#1c1c1c"
  wood: "#1b6b3a"
  fire: "#9e3428"
  earth: "#8a5a16"
  metal: "#5e584f"
  water: "#1a4a70"
typography:
  display:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "4.6rem"
    fontWeight: 900
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "4.6rem"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.06em"
  body:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.65
  label:
    fontFamily: "Noto Sans SC, WenQuanYi Micro Hei, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: "0px"
  md: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "28px"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "#ffe14a"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.yellow}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "43px"
---

## Overview

The studio is a yellow wayfinding board. A name is a destination you can read from across a kitchen table: black panels, saturated yellow ground, and the given characters at gate scale. The form stays an ordinary form. Opening a name carries those characters into the notes.

Daylight decides the light. The page is not a flax card and not a night-sky fortune chart.

## Colors

Yellow `#ffcf00` is the ground and the primary action. Ink `#121212` is the sign panels, the header, and the form. Paper `#fff6d0` is body text on a black panel. Signal `#ffe58a` is secondary text on black. Field `#1c1c1c` is the inset behind inputs and score columns.

Wood, fire, earth, metal, and water appear only on the five scores and the pillar elements. They do not color the ground, the header, or the buttons.

## Typography

One gothic, Noto Sans SC. The product name and the empty promise are black or yellow at gate scale. A recommended name is larger than the form. Labels stay small and heavy. Body copy explains the calculation and does not compete with the characters.

## Layout

On a wide window the black form is the left column and the yellow reading is the right, both inside the first screen. 起名 stays at the bottom of the form. On a phone the promise comes first and 起名 stays on the bottom edge until a result arrives. The four calculation notes sit under the work, on the yellow ground, without cards.

## Elevation & Depth

Panels are flat. The open name is the only shadow: `0 24px 60px rgb(0 0 0 / 0.35)`. Score columns rise once when a chart appears. A name list clips in once. Opening a name moves the characters; reduced motion holds them still.

## Shapes

Corners are square. Inputs, chips, pillars, and name panels are rectangles. A 喜用 score keeps a light inset so the column reads as doubled. An unknown hour is the word 未定, not a picture.

## Components

- **Header:** a black band. The name is yellow and large. The promise sits on the same band.
- **Tabs, chips, choices:** yellow outline on black. The pressed one is a yellow fill with black type.
- **Primary button:** yellow fill, black type, full width of the form. 起名 and 复制这个名字.
- **Secondary button:** yellow outline on the form, black outline on the yellow field.
- **Name row:** a black destination. The given characters are the largest type on the row. Surname, sound, and the note sit under them.
- **Score column:** five pigment columns in a black tray. Height is the score. The number is always printed.
- **Dialog:** a black panel. The name arrives at the same scale as the row.

## Do's and Don'ts

Do keep yellow at full strength on the ground and the primary action.

Do set the given characters large enough to read from across the table.

Do keep element color on the scores and the pillars only.

Do keep the factual Chinese, including the limit that this is not a fortune and not a trademark search.

Don't put a kicker above a heading.

Don't return to a flax card, a cream ground, or a cinnabar seal.

Don't paint a night chart, a gold temple, or a strobing field.

Don't draw the five scores as a row of thin progress bars.

Don't add claims the calculation does not make.
