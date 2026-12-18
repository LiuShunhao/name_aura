# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Inferred from the readme and the studio screen: the primary user is a parent or relative naming a newborn, often before or just after birth, and a second confirmed audience is someone naming a brand. They are at a phone or a computer, sometimes with family nearby, and the job is to leave with a short set of names they can explain.

## Product Purpose

问名 · 青囊起名 proposes names for a child or a brand. It exists so a person can choose a name by reading the calculation, not by accepting a verdict. Success is a name whose characters, sounds, and stroke counts the person can retell.

## Positioning

The mechanism is an inspectable cultural calculation: 八字 by solar terms, 生肖 by Lunar New Year, 康熙 stroke restoration for 五格, and 音韵羽翼 pairing inside a fixed lexicon. A generator that only returns pleasant words could not truthfully show this reading.

## Operating Context

One page, opened in a browser, from a home-screen icon, or from the Windows wrapper that serves the same page. The person picks 新生儿 or 品牌, fills the form, and presses 起名. The reading (four pillars and 喜用, or the industry brief) sits with eight names. Opening a name shows each character’s element, strokes, five grids, and why the pair was made. 再取一批 draws another batch when the inputs stay the same. 填入一组示例 loads a worked example. An unknown hour stays blank. A rare surname without stroke data asks for 康熙 counts. The same rules are explained at the bottom of the page.

## Capabilities and Constraints

Confirmed in the readme and the naming studio:

- Child inputs: surname (one or two characters), gender (不限 / 男 / 女), Gregorian birthday (a due date is allowed), optional clock time with 时辰 shortcuts, single or double given name.
- Brand inputs: industry, two or three characters, optional founder date and time.
- Shared inputs: multi-select styles (古典, 清雅, 明朗, 书卷, 灵动, 大气, 温润), up to two preferred characters, up to four avoided characters.
- Output: eight names, each with pinyin, a narrative, element badges, and a total score. The detail view adds slogan and positioning when present, five score notes, a zodiac note, per-character sense and citation, and the five-grid table. Copy writes the name to the clipboard.
- Chart rules that must stay true: solar terms, not the first of the lunar month; late 子时 (after 23:00) advances the day pillar; strength and 喜用 follow the published balance rules; missing elements are not filled when they are 忌神; zodiac is Lunar New Year and the year pillar is 立春, and both are stated when they differ; clashing radicals are excluded; strokes follow 康熙 radical restoration; grids above 81 subtract 80; 人格, 地格, and 总格 of 34, 44, 54, or 64 are discarded.
- The lexicon is a few hundred characters, with a subset cited to 诗经, 论语, 楚辞, and similar sources.
- This is a cultural calculation for choosing a name. It is not a fate judgment and not trademark advice.
- No accounts, saved lists, or server-side history are present. Session state is the form, the current batch, and the open name.
- Factual interface copy stays. Visual work does not add claims.

Undecided, and not invented here: whether names should be saved across visits, and whether more than one language of interface is required.

## Brand Commitments

The product name is 问名 · 青囊起名, with the application name 青囊起名. The voice already in the interface is plain spoken Chinese that explains the rule and refuses fortune-telling. Existing explanatory sentences are product facts, not decoration.

## Evidence on Hand

The readme states the workflow, the calculation rules, and the three chart anchors covered by tests. The studio implements that workflow. There are no testimonials, prices, customer counts, or press assets. Do not fabricate any.

## Product Principles

- Show the calculation that produced the name.
- Ask for a missing fact, or leave it empty. Do not invent an hour or a stroke count.
- A child and a brand share one method; only the inputs change.
- Every recommended name can be opened and read character by character.
- Speak in the product’s own Chinese, including the limits of what the calculation is for.

## Accessibility & Inclusion

No formal standard is recorded. The page is the same surface on a phone, a desktop browser, and an installed icon, and the form is the task. Inferred need: Chinese text remains readable at arm’s length on a phone, controls stay reachable, and an unknown hour or a rare surname is a normal path, not an error costume.
