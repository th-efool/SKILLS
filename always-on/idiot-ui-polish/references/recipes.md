# Recipes

Each one: the weak version, the better arrangement, and the values. Colours and sizes are starting points; use the project's tokens where they exist.

- [Metric tile](#metric-tile)
- [Shadows](#shadows)
- [Option cards](#option-cards)
- [Show, don't announce](#show-dont-announce)
- [Thumb zone](#thumb-zone)
- [Empty states](#empty-states)
- [Visual cues](#visual-cues)
- [Selling image](#selling-image)
- [Glance tile](#glance-tile)

## Metric tile

Weak: "Earnings" in large bold, "$4,981" small underneath. The label never changes; the figure is why anyone looks.

```
Earnings                       (●)    label 13px muted; round tinted icon at the corner
$4,981.00  ↗ 3.2%                     figure 28px 700; trend 12px, green up, red down, with the arrow
▁▂▂▃▅▄▆▇                              sparkline along the bottom, soft gradient under the line
```

- One accent per tile, shared by icon and sparkline.
- A trend needs a period ("vs last week"), in the tile or in the section heading.
- No history means no sparkline. Never draw a made-up line.

## Shadows

Weak: a shadow you notice as an outline or a smudge. Good: you notice the card is raised, not the shadow.

```css
/* on white or near-white */
box-shadow: 0 10px 48px #dedede;   /* lighter still, 0 12px 48px #e9e9e9, when cards sit side by side */

/* on a coloured page, here pale purple: shift the shadow to the page's hue */
box-shadow: 0 19px 48px #cfc9dd;   /* not #c7c7c7 */
```

- Large blur, downward offset, no spread, colour only a few steps darker than the page.
- Pick the colour by taking the page's hue and lowering its lightness, or with `color-mix(in srgb, var(--page), black 15%)`.
- Dark mode: shadows barely show. Raise the surface by making it lighter than the page.

## Option cards

Weak: radio rows reading "Basic - 10 credits (£5/month)". Name, amount and price are glued into one string, so comparing means reading all of them.

Split the string and lay the options side by side (stacked on a narrow phone):

```
                      ┌─ RECOMMENDED ─┐
┌───────────────┐     │ (icon)        │     ┌───────────────┐
│ (icon)        │     │ Economy       │     │ (icon)        │
│ Basic         │     │ £10 /month    │     │ Professional  │
│ £5 /month     │     │ ┄┄┄┄┄┄┄┄┄┄┄┄  │     │ £15 /month    │
│ ┄┄┄┄┄┄┄┄┄┄┄┄  │     │ ◎ 50 credits  │     │ ┄┄┄┄┄┄┄┄┄┄┄┄  │
│ ◎ 10 credits  │     └───────────────┘     │ ◎ 100 credits │
└───────────────┘                           └───────────────┘
```

- Big figure (price or amount, whichever people choose by), muted unit beside it, a different icon or tint per option.
- Selected: accent border of 2px, filled radio or tick, slightly raised. Selection must not rest on colour alone.
- Ribbon only when that option really suits most people.
- Keep real radios (`<input type="radio">` inside a `<label>` wrapping the card) so keyboard and screen readers work.
- Six or more options, or ones that differ in one word: a list is better.

## Show, don't announce

Weak: a picture banner, "Discover 100+ recipes selected by our chefs. Explore now". The person must tap and wait to learn whether any of it is worth it.

```
Recommended recipes                 View all
[img]        [img]        [img]
Quinoa bowl  Pizza        Dumplings
```

- Show the few best (most used, newest or most relevant; say which rule), pictured and named.
- Horizontal scroll or a three-up row; the heading says what they are.
- Keep the route to the full set. With nothing to show, fall back to one line and a link, not an empty row.

## Thumb zone

One hand, bottom of the phone: the lower middle is easy, the top and far corners are a stretch.

- Primary action: full-width filled button near the bottom. Secondary: outlined, directly above it.
- Weak: "Sign in" as a small pill in the top right while "Sign up" sits at the bottom. Good: both stacked at the bottom.
- Navigation and most-used actions go in a bottom bar. Keep delete and other destructive actions out of the easiest spot.
- Respect `env(safe-area-inset-bottom)`. Phone only; leave the computer layout alone.

## Empty states

Weak: "You have no projects!" centred on white. Good, top to bottom:

```
        [illustration]
Start managing your projects and stay organised      benefit, not absence; 20px 600
(icon) Invite teammates to work on a project          two short concrete tips, muted
(icon) Set deadlines so everyone stays on track
[           Create new project            ]           one filled button
```

Match the words and button to the cause:

| Cause | Say | Button |
|---|---|---|
| First use | What this place gives you | Create the first one |
| No search results | What was searched; how to widen it | Clear filters / Search again |
| Lost connection, error | What happened, plainly | Try again |
| Nothing saved yet, empty cart | What will appear here | Browse |
| Page not found | It is not here | Go home |
| All caught up | That it is done | Refresh, or none |

Loading is not empty: show a skeleton. Use an illustration only if the product has a style for one.

## Visual cues

Add a picture where it lets someone skip reading; none that answers no question.

| Weak | Better |
|---|---|
| "88/100%" as text | Ring or bar filled to 88%, number inside |
| Text chips: Category, Schedule, Leaderboard | Round icon buttons with a short label under each |
| "See more", bare section titles | Add a chevron or arrow to what can be opened |
| Text-only bottom navigation | Icon and label; active tab filled with the accent |
| "Step 2" text on order cards | Illustration per step and a three-segment bar, filled to the current step |
| Inbox rows of sender names | Photo for a person, logo for a company, else a coloured initial |

Ring: `background: conic-gradient(var(--accent) 88%, #eee 0); border-radius: 50%;` with an inner circle over it, or an SVG circle with `stroke-dasharray`.

## Selling image

Weak: a book cover on a pale backdrop it fades into, small title, several competing accent colours.

1. **Backdrop** matched to the product's own colours and contrasting enough that it stands off the page.
2. **Cover hierarchy**: one large title, small subtitle, few accents.
3. **Value beside it**: rating, one benefit headline, three to five ticked benefits, a real usage figure.
4. **Show the inside**: a few real pages or screens fanned behind the cover.

Ratings, counts and testimonials must be real ones the user supplies; leave the slot out otherwise. Whether a variant sells better is for a test to say, so propose the test rather than promise a number.

## Glance tile

For tiles seen side by side. Why: "Small tiles" in SKILL.md.

| Part | Values |
|---|---|
| Tile | 128 to 160px wide, white or plain surface, radius 16 to 18px, all the same height |
| Ring | 68 to 76px, stroke 8% of its size, round ends, track at a quarter of the accent |
| Picture | round, inside the ring with a gap of 4 to 5px, `object-fit: cover` |
| Number | pill on the ring's lower edge, 14px 800, white on the dark accent, 2.5px outline in the tile's colour |
| Name | 15px 800, two lines at most, centred |
| Stage or state | 13px muted, only when it tells something |

```html
<a href="…" title="Full name" aria-label="Full name. 67% of season 2 done">
  <span class="ring" aria-hidden="true">
    <img src="…" alt="">
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="46" stroke-dasharray="193.6 289"/></svg>
    <b>67%</b>
  </span>
  <b>Short name</b>
</a>
```

289 is the way round (2 × π × 46); the first number is the share of it. Turn the SVG by -90 degrees so that it starts at the top.

```js
const percent = (done) => (done >= 1 ? 100 : done > 0 ? Math.min(99, Math.max(1, Math.round(done * 100))) : 0);
const shortName = (title) => {
  const name = title.split(/[:,|(–—]|\s-\s/)[0].trim();
  return name.length < 4 || /^(part|week|season|chapter|level|unit|day|lesson)\s*\d*$/i.test(name) ? title : name;
};
```

- A stack or bar for the last days: equal blocks up to about 14, then slimmer ones and slower growth, with the number on top. Beyond some 24 nobody counts blocks.
- Buttons on the tile (settings, resume) stay clear of the ring at the narrowest size.
- Keep one accent per tile, and never the same as its neighbour's.
