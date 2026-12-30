# Sweep: what owners complain about later

Go through every screen and state, both devices. For each finding ask where else the same thing happens. Fix by removing first, then moving, then restyling, and only then adding.

## Loud
- Controls visible when nobody needs them. Show them on selection, on hover with a visible hint, or in a menu.
- Words where a known icon will do; icons nobody would understand without a word.
- A whole screen or dialog for something a small menu could do.
- Formatting that must be clicked although people could just type it.
- Two places with the same action; a bar that looks glued on instead of part of the page.
- Help text that explains a layout that should explain itself.
- An old control that a newer, better way made pointless.

## Weaker than before
- Compare with the brief's list: every feature, shortcut, state, setting. Especially times, reminders, timers, links to other apps, sharing, undo, search.
- A new copy of something the product already does better elsewhere.
- Old content that opens differently or loses a part.

## Hard to read
- Run `scripts/contrast.mjs` for every text on every fill, also faded. Colours chosen automatically must be safe whatever is chosen.
- Text on pictures, dates, placeholders, finished items, the keyboard focus.
- Long words, long titles, another language, 200% zoom.

## Hard to use
- Hover and grab areas that only work within a few pixels.
- Things that jump further than they must, or move although nobody touched them.
- A new thing that lands somewhere else than where the person pointed.
- Actions without a preview of the result, or without Undo.
- Accidents: a click that only meant "stop typing", a drag that meant "scroll".
- Fast typing, pasting, phone keyboards and slow connections. Try them for real; scripted events miss them.

## Generic again
- Cover the logo and crop to a quarter of the screen: is it still this product?
- Identical rounded cards in a row, a gradient for lack of an idea, stock pictures, one accent colour on grey, empty praise in headings, decoration that means nothing.
- A standard widget sitting inside the new design (the board, the date picker, the empty page, the error).
- Sample content that is too pretty. Look again with a dull white screenshot and "asdf".

## Wrong job
- Say what the page is for, then name the first thing the eye meets. Do they match?
- On the phone too? Does it use the whole screen, and is the main thing in the middle of it?
- Does the page show people things they already know or have, instead of the next useful step?

## Whole
- Empty, loading, error, full, signed out, read-only, first visit, coming back after a week.
- The step before and the step after this page: does the change feel like the same product?
- Reduced motion, keyboard only, screen reader names, touch targets of 44px.
