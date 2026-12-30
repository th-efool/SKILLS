---
name: idiot-ui-polish
description: "Redesign a flat screen or component so the eye lands on what matters: turns 'Label: value' lists into cards with a hero value, status badge, icon fact row and person block; also fixes stat tiles with loud titles, hard or grey shadows, bland plan or option lists, 'explore now' banners, buttons out of thumb reach, blank empty states, text-only lists, and rows of tiles or progress cards that say too much. Use whenever the user asks to make a card, listing, detail panel, profile, order, summary or dashboard tile look good, clear or scannable, says a UI is flat, boring, cluttered, amateur, a wall of text, looks like a form or database dump, or that everything looks the same, wants information hierarchy or attention directed, asks for a UI polish or review, or is building cards, pricing, lists or empty states. Also when the user says IdiotUiPolish. For gestures, motion and a whole-area upgrade use idiot-ux-upgrade; for a new look or identity use idiot-design-director."
---

# IdiotUiPolish

Most weak screens are not ugly. They say everything at one volume, so the person has to read all of it to find the one thing they came for. The fix is usually a new arrangement, not a new coat: if your result is the same rows in the same order with some text made bold, you have not done the job.

The input is a screen, component or page. If none is named and none is obvious from the conversation, ask which. If the user asked for a review only, report and do not edit.

## How to run it

1. **Look at it.** Screenshot it with real content, at a computer size and at 360px wide.
2. **Match the problem** to the table at the end. Anything showing one item's details starts with the next section.
3. **Rebuild the markup**, not only the styles. Use the project's fonts, colours, icons and components; take the arrangement and the size relationships from here.
4. **Screenshot again** and run the checks under "Before you call it done". Fix what fails.

## Directing attention: from field list to designed card

This is the core move. It applies to a listing, order, booking, profile, job, event, invoice, or any block that reads like a form filled in.

### 1. Rank every field

List all of them, then order by what the person needs in order to decide or act. Ask: looking at twenty of these side by side, what do they compare first? Usually that is a price, amount, time or score; sometimes it is the name. Do this before touching a style.

### 2. Give each field a role

| What the field is | What it becomes |
|---|---|
| Whatever ranked first, usually a number (price, total, score), sometimes the name | Hero: largest and boldest thing in the card |
| Name or title, when a number outranks it | Title: semibold, clearly smaller than the hero |
| Status, type, category (For sale, Paid, Full time) | Small tinted pill, on the same row as the hero, at the far end |
| Location | Pin icon and muted text on one line |
| Short comparable facts (size, rooms, duration, seats) | One horizontal row, each an icon, a strong number and a muted unit |
| A person or company | Their photo (else initials in a circle), name semibold, phone or email muted beneath |
| Date and time | Icon and text; relative if that is what matters ("in 2 days") |
| Reference numbers, fine print | Smallest and most muted, last, or behind "Details" |
| Something to do, already in the product | One filled button; any other is outlined or a plain link |

Do not add a button the original does not have: a phone number or email can itself be the link, and a new action is something to suggest in your report.

A field that fits no row is a short muted line. Do not drop fields to make the card pretty; move the minor ones down or behind a detail view. (Tiles in a row follow "Small tiles" below.)

### 3. Delete the labels the value already explains

"Price: £450,000" says price twice. A currency sign, a pin, an avatar, a unit ("sqft", "bed") or a pill's wording already tells the reader what they are looking at, so the label goes. Keep it for screen readers (`aria-label` or visually hidden text).

Keep a visible label only where the value is ambiguous without it (two dates, two amounts, a bare code). Then make it small and muted above the value, never a "Label:" prefix in the same weight.

### 4. Group into zones

Top to bottom: picture, then **identity** (hero, status, title, location), **facts** (the row), **who and what next** (person, button). Separate zones with a thin divider or more space. Inside a zone 4 to 8px; between zones 16 to 20px; card padding 16 to 24px. The distances do the grouping.

### 5. Set the volume

Three tones only: strong (near-black), body, muted grey. One accent colour, kept to the pill, icons, initials and button, never running text.

| Role | Size and weight (16px base) |
|---|---|
| Hero | 28 to 32px, 700 to 800 |
| Title | 18 to 20px, 600 |
| Fact number, person name | 15 to 16px, 600 to 700 |
| Muted line, unit, phone | 13 to 14px, 400 |
| Pill | 12 to 13px, 600, rounded, pale tint of the accent |

Use the project's nearest steps. What matters is the gaps: a hero barely larger than the title is no hero.

### Worked example

Before, every line 15px grey-black:

```
Senior Product Designer
Type: Full time
Company: Northwind
Location: Berlin, Germany
Salary: €78,000
Experience: 5+ years
Team size: 8
Start: March
Recruiter: Ana Ruiz
Email: ana@northwind.example
[Apply]
```

Ranking: here people compare by role first, then salary, so the title is the hero and salary comes second.

```
Senior Product Designer                 [Full time]   24px 800, pill
€78,000 /year                                         20px 700 + muted unit
⌖ Northwind · Berlin                                  muted
─────────────────────────────────────────────
▣ 5+ yrs exp     ▣ 8 in team     ▣ starts Mar         one row, strong + muted
─────────────────────────────────────────────
(AR)  Ana Ruiz                          [ Apply ]     initials, name 600
      ana@northwind.example                           muted
```

When the name is the hero it can be nearer the second item in size than a hero number would be, but it stays the biggest and boldest.

Ten uniform lines became five short bands, and not one "Label:" survived. A different kind of card ranks differently: where price is what people compare, the price goes first and biggest, above the name.

### Before you call it done

- **Squint** (or shrink the shot to a quarter). The first thing you see is rank 1, the second is rank 2.
- **It got shorter.** A rebuilt card with the same data is normally no taller than before. Taller means labels or air were added, not hierarchy.
- **No "Label:" rows** remain that a value could carry itself.
- **Nothing lost, nothing invented.** Every original field is still there or deliberately behind a detail view. Do not make up photos, ratings, badges or figures to fill the design.
- **Long content survives**: a long name, a huge number and a missing field, at 360px wide, with no overflow or broken row. Check at 360 itself; a row that holds at 500px often wraps there.
- Icons come from the project's set, else simple inline SVG; never emoji. Meaning never rests on colour or an icon alone.

## Small tiles: a hint, not a record

A tile on a home page or dashboard, seen in a row of its kind, has a different job from a card somebody studies. It answers "which one is it, and how is it going?" in under a second. Everything else lives one tap away.

Learned on a row of course tiles that was rejected three times: first text stacked under a cropped picture, then the text laid over a large picture, both still ending in "47 min, yesterday". What was kept:

```
Weak                                   Kept
[ big picture, cropped or stretched ]      ╭─────╮
The Complete History of Bread,             │ pic │   small round picture, ring = progress
From Flour to First Loaf                   ╰─67%─╯   the number sits on the ring
47 min, yesterday                       Bread at Home
```

- **Moving text is not ranking it.** Putting the same lines on top of the picture changes nothing. Ask of each line: would anybody miss it? "47 min, yesterday" answered no question, so it went.
- **Picture as a hint.** Where it only has to be recognised, small and round beats large. Where the picture is the thing itself (a photo, a product, a cover being chosen), show it whole and never stretched.
- **Name as a hint.** Cut at the first colon, comma or dash: "Bread at Home, From Flour to First Loaf" becomes "Bread at Home". Keep the full name for the tooltip and screen readers. Use the full one when two would look alike or the short one says nothing ("Part 1").
- **One fact, one shape.** A share becomes a ring or bar with its number on it. An amount becomes a height. Do not repeat it in words.
- **Same size for all**, whatever picture or name arrives. One odd shape makes the row look broken.
- **Two or three words at most** for a state: "New", "Done", "Paused".

This is the one place where fields may leave the surface. List what you took off and where it is found now.

### Numbers that grow for ever

A picture of a lifetime total breaks: after a year every bar is at the ceiling and one more changes nothing. Give each number the span that keeps it alive:

- **What I did lately**: the last seven days, as height or bars. Rolling days, or every Monday starts empty. Say the span once, in the heading.
- **How far I am**: a share of the current stage (season, level, chapter), not of everything. "4% of 1000" discourages; "67% of this season" does not. When there is only one stage, leave its name out.
- **The total**: one number somewhere else, if it is worth showing at all.

Then be exact: never 100% before it is finished, never 0% after the first step, and doing the same thing again does not count as new. Draw it with 0, 1, 15, 200 and a finished one before you show anybody.

### When it gets rejected

"Ugly", "too much" and "it's a drag" are about how much there is to read, before they are about colours. Take something away first. If two rounds bring the same complaint, change the arrangement, not the finish. When the user gives an example picture, name the principle in it and apply that; do not copy its parts.

## Other problems

Code and values for each are in [references/recipes.md](references/recipes.md); read the section you need.

| You see | Do | Recipe |
|---|---|---|
| Stat tiles with big titles and small figures | Invert: small muted label, big figure, small trend, sparkline | Metric tile |
| Hard, dark or tight shadows; grey shadow on a colour | Soften; tint toward the background | Shadows |
| Plans or options as a plain list | Selectable cards with the deciding figure big | Option cards |
| "Discover 100+ recipes, explore now" banner | Show the best three items and "View all" | Show, don't announce |
| Primary action at the top of a phone screen | Move it into thumb reach | Thumb zone |
| "You have no projects." and blank space | What this is for, tips, one button | Empty states |
| A row of tiles with long names, dates and minutes; a total that only grows | Hint picture, short name, one shape per fact | Glance tile |
| Steps, stats, tabs or inbox rows told apart only by reading | Progress ring, step bar, icons, faces | Visual cues |
| Product or cover image lost in its background | Matched backdrop, benefits, inside pages | Selling image |

Fix what is wrong and leave the rest; a part that already reads well does not need a recipe applied to it.

## Report

Show before and after. Say what was ranked first and why, what each field became, what you left alone on purpose, and what you could not try (a real phone, real data, a conversion test). If the ranking was a guess about what the user's people care about, say so; it is the one thing they can correct that changes everything else.

## Source

"Small tiles" comes from a real redesign and its owner's rejections. The other patterns are taken from watching two uxpeak videos, "Top 5 UX/UI design tips": [part 1](https://www.youtube.com/watch?v=8pMUkEbAM7g) and [part 2](https://www.youtube.com/watch?v=gG4urkinFQI). Sizes above are working defaults, not from the videos, and none of this is measured law; the project's own rules and real user evidence win.
