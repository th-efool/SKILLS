# Drawing: images, exact screens, Figma

## Order that worked with the Figma connector

Tool names may differ; look for them in the tool list first and read each one's current instructions, which win over this page.

1. `whoami`: right account, and is it allowed to edit? Image credits may be used up although everything else works.
2. `create_new_file`, or the file the user named. Then `create_session` with that file's key; pass the session id on.
3. Read the skills Figma asks for (`figma-use` before any `use_figma`).
4. `generate_image`, 1536×1024 for computer screens, upright for phone. The images can be asked for together; about 20 seconds each. Download the full picture from the link in the answer (links expire) and **look at it at full size**.
5. Build the exact screens as HTML. `html_to_figma` with a CSS selector (one frame per match) gives a one-time address; POST the page to it: `curl -f -X POST "<address>" -H "Content-Type: text/html" --data-binary @board.html`.
6. `use_figma` to name the frames, set them out in a grid, move older rounds to a page called "Earlier versions", and return screenshots. Judge **those**, not the browser's: the import can squash small things.

If the account is out of credits or cannot open the file, tell the user and let them switch accounts themselves: they may have to log out in their browser first, or the same account reconnects. Do not wait idle: exact screens need no credits. Another image tool is fine, but say which was used. Uploading to Figma leaves the computer, so no private content in it.

## Image prompts

One prompt per screen, long and concrete. In this order: what kind of picture ("High fidelity UI of a <device> <app>, flat, straight-on, pixel crisp, like a finished product screenshot") · the moment · background with its hex · number of things on screen and where each one is · for each thing its size, colour, content and **the exact words** in quotes · type · how much stays empty · what must not appear.

- Repeat the rules of `rules.md` with hex values in every prompt; the images do not remember each other.
- Say what you do not want by name: no gradients, no shadows, no tilted things, no device frame, no lorem ipsum, and everything from the rejected list.
- Few things, large. Long lists of small text turn into mush.
- After round 1, write down per image what is right and what is wrong, and rewrite the prompt. "Better" and "more beautiful" change nothing; "2 to 4 tiles, different heights, stepped outline" does.
- To compare layouts, give all of them the same content.
- Use the images for mood, composition and courage. Expect crooked edges, mixed picture styles, invented controls and broken words. Never crop a finished asset out of them for the product without checking it, and do not trace their mistakes.

## Exact screens

- One HTML page, each screen a box at real size: 1440×900 and 390×844. Generate it with a small script, so that a rule such as "only outside corners are round" is written once and holds everywhere.
- **Embed the real font** and wait for `document.fonts.ready`. A fallback font causes false overflows and wrong line breaks.
- Pictures inside the file (data addresses). Use the product's own art first; it fits better than anything new.
- Content somebody would really write, with facts that are true and relations that make sense. Judges and users notice "why are these two linked?".
- Keep every thing the same colour and shape on every screen it appears on.
- Check by script for anything wider or taller than its box, then by eye at full size.
- Body text at least 14 to 15px on computers and 16px where people type on a phone.
- If the project already has a component library or design system in code, draw with its real parts instead of copies.

A good set: first minute · ordinary busy day · best moment · one more core state · phone (two or three) · how it works in three pictures · colours and type. If one screen carries the idea badly, that is news about the idea.
