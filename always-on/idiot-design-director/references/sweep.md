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

## Pictures that say "made by AI"
The owner about a page of generated floating islands: "this type of aesthetic screams AI generated."
- Signs: floating islands, tiny worlds with every leaf and brick drawn, a row of cut-out objects in one glossy style, handwriting labels under each, things that hang in the air for no reason, texture everywhere.
- First ask what the page has that is true (times, people, places, progress) and let that be the picture. A drawing of live facts cannot be anybody else's.
- If a picture is needed, let it be one quiet scene that something stands in front of, never a set of ornaments.

## Ick
The owner, seeing a black hole on a waitlist: "you are alienating a wide audience… imagine I'm interested in drawing."
- Read each first screen as three very different people. Does any example, picture, word or button say "this is for others"? One niche subject does. So do two big buttons for tools only office workers or programmers use.
- Examples for a wide audience: things nearly everybody likes, several of them, taking turns. Specific and lively, not bland: "Draw a cat that looks alive", not "Learn anything".
- Search for every copy: sample data in your own drawings, link previews, emails, empty pages, the landing page. People judge a drawing by its sample words, so choose those just as carefully.
- Also: cringe jokes, false closeness, showing people's private data back to them, fake numbers.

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
- What does this page badly need that does not exist (a way to reset a password)? Never draw a dead link; raise it early.
- Reach hidden states by faking the server's replies inside the page, so nothing real is sent. Then do the main job once for real on a local copy.
- Eight sizes: 320x568, 360x640, 768x1024, 800x360, 1024x600, 1366x650, 1920x1080, 2560x1080.
- Empty, loading, error, full, signed out, read-only, first visit, coming back after a week.
- The step before and the step after this page: does the change feel like the same product?
- Reduced motion, keyboard only, screen reader names, touch targets of 44px.
