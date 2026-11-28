---
name: idiot-story-weaver-translator
description: "Ultra-fast, end-to-end StoryWeaver story translator, layout/overlap fixer, and publisher. Use whenever the user provides a storyweaver.org.in story link (or title) and source/target languages to translate, format, adjust box positions/font sizes, review, and publish in the browser without slow page-by-page reasoning."
---

# Idiot StoryWeaver Translator

Translate, format, de-overlap, preview, and publish any StoryWeaver (`storyweaver.org.in`) book end-to-end in **~5–8 batched browser actions** instead of slow page-by-page round trips.

## Hard Rules (Read Before Running)

1. **NEVER translate one page per LLM turn.** Batch-harvest ALL pages first, translate the entire book in ONE turn, then batch-inject & de-overlap in chunks of **2–3 pages (up to 4 boxes) per script** (stays safely under the 30s script timeout).
2. **NEVER match boxes by DOM order or `bb.x > 500`.** DOM order frequently differs from visual numbering (`1, 3, 2` or `3, 2, 1`), and horizontal scroll shifts `x`. Always match Original ↔ Translation boxes by `.page-position-content` badge number (`1`, `2`, `3`, ...).
3. **NEVER click the top `Save` button mid-run.** `Save` redirects out of the editor to `/en/v0/profile/drafts`. Every blur fires `POST .../save_content_on_blur` (`200`) and every drag fires `POST .../box/<boxId>` (`200`), auto-saving everything live.
4. **NEVER rely on bare `.innerHTML = ...` or `.fill()` for formatting.** StoryWeaver uses `wysihtml`, which resets font-size spans to `text-font-normal` unless applied through the toolbar + keyboard span entry flow.
5. **NEVER auto-login.** If the header shows `Sign Up/Log In` or redirects to sign-in, STOP and ask the user to log in manually in the browser pane.
6. **AVOID Concurrency Rate Limiting (HTTP 429):** StoryWeaver's `/node/api/v1` rate limits aggressive concurrent requests. If running multiple stories, run at most **2–3 subagents simultaneously** (or stagger their start by ≥30s). When hit with 429, StoryWeaver renders "Oops / Error Code 500" and hides the user session in the header — simply wait 10–15s and reload.

---

## StoryWeaver DOM & API Cheatsheet

- **Desktop Editor URL:** `https://storyweaver.org.in/en/v0/editor/story/<draft_id>`
  - *Note:* If clicking "Translate" opens `/en/editor/<id>/mobile-translate/<draft_id>/book-title`, immediately grab `<draft_id>` and navigate directly to `/en/v0/editor/story/<draft_id>` to use the desktop v0 editor!
- **Original panel:** `#left_side_editor .content, #left_side_editor .text-box`
  - Badge: `.page-position-content` (`data-content-position="N"` or innerText `N`)
- **Translation panel:** `.pb-panel__right .text-box` (`id="text-box-<boxId>"`, `data-textbox-id="<boxId>"`, `data-page-id="<pageId>"`)
  - Editable inside wrapper: `.txtEditor` (becomes `[contenteditable="true"]` asynchronously on click)
  - Resize handles (visible when active): `.square.border_top`, `.square.border_bottom`, `.square.border_left`, `.square.border_right`
  - Overflow warning class: `.pb-page-overflown-text-highlight`
- **Font-size spans (`<span class="text-font-*">`):** `smallest`, `small`, `medium`, `normal`, `large`, `largest`, `extra-large`
- **Alignment classes (on `<p>`):** `wysiwyg-text-align-left`, `wysiwyg-text-align-center`, `wysiwyg-text-align-right`, `wysiwyg-text-align-justify`
- **Toolbar selectors:**
  - Font size: `#textFontSize` → `#translateTextSize a[data-wysihtml-command-value="<size>"]`
  - Alignment: `#textAlignment` → `#translateTextAlignment [data-wysihtml-command="<cmd>"]` (`justifyLeft`, `justifyCenter`, `justifyRight`, `justifyFull`)
  - Style buttons: `#textFontStyle` → `#translateTextStyle [data-wysihtml-command="bold"|"italic"|"underline"]` (or `Control+b` / `Control+i`)
- **AJAX endpoints (wait on these, do not use blind sleeps):**
  - Page change: `GET /en/v0/editor/story/<storyId>/navigation_page/<pageNum>`
  - Box text/HTML save: `POST /en/v0/editor/page/<pageId>/save_content_on_blur?box_id=<boxId>`
  - Box move/resize save: `POST /en/v0/editor/page_editor/<pageId>/box/<boxId>`
  - Inner cover creation (Step 2 publish on multi-creator books): `PATCH /en/v0/editor/story/add_front_inner_cover_page`

---

## Orchestration Pattern (Parent + `browser` Subagent)

If running via a `browser` subagent (`Model: "flash"`), complete the whole book in **2 subagent dispatches**:
1. **Dispatch 1 (Phases 1 + 2):** Open story URL → verify login → launch target-language editor → batch-harvest all pages & story metadata → return the JSON dump.
2. **Parent Turn (Phase 3):** Translate title, transliteration, synopsis, and ALL pages/boxes into a single structured JSON plan.
3. **Dispatch 2 (Phases 4 + 5):** Send the complete JSON plan to the same `browser` subagent (`send_message`) to batch-apply text/formatting, auto-fix overlaps/overflows, preview, and publish.

If executing browser steps directly, run Phases 1 → 5 sequentially.

---

## Phase 1: Open Story & Launch Translation Editor (1 Script)

1. Navigate to the story URL (`https://storyweaver.org.in/en/stories/<slug>`) at viewport `1280x800` (`waitUntil: 'domcontentloaded'`, then wait for networkidle).
2. Check login state:
   - If the header contains `Sign Up/Log In` and status is 200 without 429, **STOP** and instruct user to log in.
   - If status is 429 or "Oops / Error Code 500", wait 15s and reload once.
3. Scrape the **Original Title** (`h1`) and **Original Synopsis** from the story page.
4. Start translation:
   - Click `Translate this Story`.
   - Open `Select language`, fill the target language (e.g. `Hindi`), click the checkbox with `{ force: true }`, then click `Translate`.
5. Wait for navigation. If it opens `/mobile-translate/<draft_id>/...`, immediately redirect `page.goto('https://storyweaver.org.in/en/v0/editor/story/' + draftId, { waitUntil: 'domcontentloaded' })`.
6. **Init & Reload Guard:** Check `await page.locator('.txtEditor').first().isEditable().catch(() => false)`. If `.txtEditor` is not editable, run `await page.reload({ waitUntil: 'networkidle' })` once.
7. **Tour Modal Guard:** Dismiss any `New Feature Alert!` modal if present:
   ```js
   async function dismissAlert(page) {
     const alertText = page.getByText('New Feature Alert!');
     if (await alertText.isVisible().catch(() => false)) {
       await page.mouse.click(1234, 105);
       await alertText.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
     }
   }
   ```

---

## Phase 2: Batch-Harvest All Pages & Formatting (1–2 Scripts)

Inspect how many total pages exist from the page indicator (`Page 2 /N`, where `N - 1` editable pages exist from `2` to `N`). For books ≤ 25 pages, harvest all pages in **one** script; for > 25 pages, chunk into batches of 15 pages (`2..16`, `17..N`).

Run this harvester loop on pages `startPage..endPage`:

```js
async function readCurrentPage(page) {
  const leftBoxes = await page.locator('#left_side_editor .content, #left_side_editor .text-box').evaluateAll(els =>
    els.map(el => {
      const badge = el.querySelector('.page-position-content')?.innerText?.trim() || '';
      const html = el.innerHTML;
      const text = el.innerText.replace(/^\s*\d+\s*/, '').trim();
      const sizeMatch = html.match(/text-font-(smallest|small|medium|normal|large|largest|extra-large)/);
      const alignMatch = html.match(/wysiwyg-text-align-(left|center|right|justify)/);
      return {
        badge,
        text,
        size: sizeMatch ? sizeMatch[1] : 'normal',
        align: alignMatch ? alignMatch[1] : 'left',
        hasBold: /<(b|strong)\b/i.test(html),
        hasItalic: /<(i|em)\b/i.test(html),
        html: html.replace(/\s+/g, ' ').slice(0, 600),
        style: el.getAttribute('style') || ''
      };
    }).filter(x => x.badge || x.text)
  );

  const rightBoxes = await page.locator('.pb-panel__right .text-box').evaluateAll(els =>
    els.map(el => {
      const r = el.getBoundingClientRect();
      return {
        id: el.id,
        boxId: el.getAttribute('data-textbox-id'),
        pageId: el.getAttribute('data-page-id'),
        badge: el.querySelector('.page-position-content')?.innerText?.trim() || '',
        style: el.getAttribute('style') || '',
        bb: { x: r.x, y: r.y, width: r.width, height: r.height }
      };
    })
  );

  return { leftBoxes, rightBoxes };
}

const harvested = [];
for (let p = startPage; p <= endPage; p++) {
  if (p > startPage) {
    await Promise.all([
      page.waitForResponse(r => r.url().includes(`/navigation_page/${p}`), { timeout: 15000 }).catch(() => null),
      page.locator('#next_page').click()
    ]);
    await page.locator('.pb-panel__right .text-box .txtEditor').first().waitFor({ state: 'visible', timeout: 10000 });
  }
  harvested.push({ page: p, ...(await readCurrentPage(page)) });
}
return harvested;
```

---

## Phase 3: Translate Everything in ONE LLM Turn

Using the harvested JSON + original title & synopsis, produce a single structured translation spec covering:
1. **`title`**: Natural target-language title.
2. **`englishTitle`**: Roman/English-script transliteration (mandatory in StoryWeaver's publish form, e.g., `Khushhaal Haath`).
3. **`synopsis`**: Natural target-language synopsis.
4. **`pages`**: Ordered array (`2..N`), where each box maps by **`badge`** (`"1"`, `"2"`, `"3"`...) and specifies:
   - `badge`: exact string from Original (`"1"`, `"2"`, etc.)
   - `size`: match Original `size`, OR step down one tier (`normal` → `small`, `medium` → `small`, `small` → `smallest`) whenever Devanagari text is taller or the string is >15% longer than English.
   - `align`: match Original (`left`, `center`, `right`, `justify`).
   - `paragraphs`: array of paragraphs, where each paragraph has formatted segments `[{ t: "...", b: true/false, i: true/false }]`.

---

## Phase 4: Batch-Inject Formatted Text & Auto-Fix Overlaps (Chunks of 2–3 Pages / Up to 4 Boxes)

Run chunks of **2–3 pages per script** (`2..4`, `5..7`, `8..10`, ...) to comfortably complete within 15–25 seconds.

### Bulletproof `fillBox` Recipe (Zero Leading 'a', Zero Truncation, Multi-paragraph Alignment)
```js
async function blurAndSave(page, editor) {
  const [resp] = await Promise.all([
    page.waitForResponse(r => r.url().includes('save_content_on_blur'), { timeout: 3500 }).catch(() => null),
    page.locator('.pb-toolbar__text--original').click()
  ]);
  if (resp && resp.status() === 429) {
    await page.waitForTimeout(1500);
    await editor.click({ position: { x: 15, y: 10 }, force: true });
    const [resp2] = await Promise.all([
      page.waitForResponse(r => r.url().includes('save_content_on_blur'), { timeout: 4000 }).catch(() => null),
      page.locator('.pb-toolbar__text--original').click()
    ]);
    return resp2 ? resp2.status() : 0;
  }
  return resp ? resp.status() : 200;
}

async function fillBox(page, boxId, paragraphs, size = 'small', align = 'left') {
  await dismissAlert(page);
  const box = page.locator(`#${boxId}`);
  const editor = box.locator('.txtEditor');
  
  // Scroll toolbar & editor into view so horizontal scroll never hides buttons
  await editor.scrollIntoViewIfNeeded();
  await editor.click({ position: { x: 15, y: 10 }, force: true });
  await box.locator('.txtEditor[contenteditable="true"]').waitFor({ timeout: 5000 });

  // Clean wipe of previous content
  await editor.fill('x');
  if ((await editor.innerText()).trim() !== 'x') {
    await editor.press('Control+a');
    await editor.press('Backspace');
    await editor.fill('x');
  }
  await editor.press('Control+a');
  await editor.press('Backspace');

  // Set font size
  await page.locator('#textFontSize').scrollIntoViewIfNeeded();
  await page.locator('#textFontSize').click();
  await page.locator(`#translateTextSize a[data-wysihtml-command-value="${size}"]`).click();

  // Bulletproof span preservation with sync tick
  await page.keyboard.type('a');
  await editor.innerHTML(); // brief sync tick
  await page.keyboard.press('Backspace');
  if ((await editor.innerText()).trim() === 'a') {
    await page.keyboard.press('Backspace');
  }

  // Type paragraphs and inline bold/italic segments
  for (let i = 0; i < paragraphs.length; i++) {
    if (i > 0) await page.keyboard.press('Enter');
    for (const seg of paragraphs[i]) {
      if (seg.b) await page.keyboard.press('Control+b');
      if (seg.i) await page.keyboard.press('Control+i');
      await page.keyboard.insertText(seg.t);
      if (seg.i) await page.keyboard.press('Control+i');
      if (seg.b) await page.keyboard.press('Control+b');
    }
  }

  // Multi-paragraph alignment fix: select all paragraphs before setting alignment
  if (align !== 'left') {
    await editor.press('Control+a');
    const cmd = align === 'center' ? 'justifyCenter' : align === 'right' ? 'justifyRight' : 'justifyLeft';
    await page.locator('#textAlignment').scrollIntoViewIfNeeded();
    await page.locator('#textAlignment').click();
    await page.locator(`#translateTextAlignment [data-wysihtml-command="${cmd}"]`).click();
  }

  // Blur to trigger auto-save HTTP 200
  return await blurAndSave(page, editor);
}
```

### Automatic Overlap & Overflow Fixer
On every page after all boxes are filled:
1. **Check overflow:** If `.pb-page-overflown-text-highlight` count `> 0` OR `scrollHeight > clientHeight + 3`, shrink font size (`normal` → `small` → `smallest`) or drag `.square.border_bottom` downward (`+18px`), awaiting `POST .../box/<boxId>`.
2. **Check pairwise overlap:** If box `A` (upper) overlaps box `B` (lower) (`A.y + A.height > B.y - 4`), drag `B` downward via its **top border edge** (`bb.x + 15, bb.y + 1` — bypassing the center resize square!) awaiting `POST .../box/<boxId>` (`200`), then blur.

---

## Phase 5: Preview, Publish & Verify Live Reader (1–2 Scripts)

1. **Quick Preview Audit (1 script):**
   - Click `preview` (`a[href*="?preview=true"]`).
   - Step through slides using `ArrowRight` or clicking `a.page-control.next-page`. (Note: `#myModal` has `aria-hidden="true"`, so check `page.content()` or locators directly).
   - Close Preview via `#close-button`.
2. **Publish Step 1 (`#publishModal`):**
   - Click `publish` (`page.locator('[title*="publish"], a:has-text("publish")').last()`).
   - Fill `#story_title` (target language), `#story_english_title` (Roman script), and `#story_synopsis`.
   - Scroll and click `Continue` via `page.locator('.pb-modal:visible, [role="dialog"]:visible').getByText(/continue/i).last()`.
3. **Publish Step 2 (`#review_book_covers`):**
   - If an `Ok` prompt appears (adding front inner cover on multi-creator stories), click `Ok`, wait for `.blockUI` to detach, re-open `publish` → `Continue`.
   - Click `publish` (`#publish_story` or `a:has-text("publish")`).
4. **Live Verification:**
   - Navigate to `/en/stories/<draft_id>` and `?mode=read`.
   - Confirm HTTP 200, translated title, reading level badge, and clean rendering of cover and inner pages.
