---
name: idiot-ux-upgrade
description: "Take one page, feature or app area through a full UX/UI upgrade: investigate it, research, plan phone and computer separately, build, try it with real mouse and touch input, and open a PR. Makes it intuitive, physical and fun (drag, throw, swipe, spring, direct manipulation) while staying calm and professional. Use whenever the user wants a page to feel better, more intuitive, more fun, physicsy or interactive, asks to audit or enhance the UX/UI of a page, wants a proper phone version, or says things like 'do for X what you did for notes / social / play / home', 'go as far as you can' or 'make this page feel good', even if they never say UX. Also when the user says IdiotUxUpgrade. Not for a single small style fix or a bug with a known cause."
---

# IdiotUxUpgrade

Take one area of a product from "works" to "people get it without being told, and enjoy using it". The result is a pull request that was tried by hand, not a list of ideas.

The input is an area ("explore", "study rooms", "settings") and perhaps a wish. If no area is named and none is obvious from the conversation, ask which one; that is the only question worth stopping for. Otherwise choose sensibly, say what you chose, and carry on through every phase. If the user asked only for ideas or a plan, stop after phase 3.

Keep the phases on the visible task list, so the user can follow:

1. Investigate · 2. Research · 3. Plan phone and computer · 4. Build · 5. Try it and fix it · 6. Check, commit, PR

If `references/projects/<repository name>.md` exists, read it first. It holds that project's setup, the helpers it already has and its owner's taste. These files are private to this computer: never publish them. For a project without one, offer to write one at the end if you learned things the repository does not say.

## What good means here

These are the standard for every choice below.

- **No learning curve.** A thing does what its look promises. If a feature needs a tooltip to be found, look for a better place or shape first.
- **Every gesture is a second way.** The same thing stays reachable by a button, a menu or a key. That keeps it usable for keyboard and screen reader users, and lets gestures be bold because nothing depends on them.
- **Show what will happen before it happens.** While something is held, mark where it can land and say in two or three words what letting go does. Hidden gestures give a visible hint as they begin.
- **Never by accident.** Scrolling, selecting text and tapping come first. A gesture needs a clear direction, distance or hold before it takes over; Esc or going back cancels it. Anything that loses something gets Undo, or a question first.
- **Physical, not decorative.** Things have weight: they follow the hand, keep their speed when thrown, settle softly. Motion explains where something came from or went. Celebrate rarely, for things that were really achieved.
- **Calm and professional.** No clutter, no duplicate buttons, no new panels when an existing place will do. Prefer removing to adding. Keep the existing visual language unless the user asked for a new one.
- **Reduced motion means still.** Everything must work with `prefers-reduced-motion`.

## 1. Investigate

Work in a fresh branch from the up-to-date default branch, preferably in a git worktree, because other sessions may be using the main checkout.

- Read the repository's instructions and the notes of the module you will touch. Learn its rules on what must not change: privacy, permissions, copy, product decisions.
- Map every screen and state: empty, loading, error, full, long names, signed out, read-only roles. Find which code draws phone and which draws computer, and the breakpoints.
- Run it and look. Take screenshots at a phone and a computer size before changing anything. Reading code does not show what is awkward.
- Use it for its main three to five jobs and count: taps, waits, places where you have to read, places where nothing answers your touch.
- List what already exists: gestures, motion helpers, menus, sheets. Reuse these. Two slightly different springs or swipes feel broken.

Finish with a short list of real frictions, worst first, each with where it is. Bugs you meet go on it too.

## 2. Research

Look at how the best comparable products handle the same jobs, on each kind of device. Search the web when it is available, and look especially for documented platform behaviour (iOS and Android gestures, browser swipe-back, long press, pointer and touch events) instead of trusting memory. Take the principle, not the look. A few well-aimed searches are enough. Note which idea answers which friction, and drop ideas that answer none.

## 3. Plan each screen size on its own

Write **two plans, each from a blank page**. Do not write one and adapt it: a phone page derived from the computer one ends up as a squeezed column, and the other way round leaves a computer page with giant buttons and hidden space.

For each, start with the situation:

| | Phone | Computer |
| :-- | :-- | :-- |
| Situation | One thumb, short visits, on the move | Two hands, long sessions, much visible at once |
| Reach | Main actions low; the top is far away | Pointer is exact; the edges are easy |
| Natural moves | Swipe, pull, hold, flick, throw | Drag between places, hover, double-click, wheel, keys, right-click |
| Going back | Push the page away | Several panes side by side, Esc |
| Not there | Hover, right-click, spare width | Touch, vibration |
| Watch out | Safe areas, keyboard covering things, browser swipe-back, 44px targets | Selecting text, focus rings, wide windows |

Then for each: the first thing seen, the main job in as few moves as possible, the gestures with their visible equivalent, and what this device deliberately leaves out. Different structure, navigation and order are fine; share data, state and small parts, not layouts. Decide what a tablet or a narrow window gets, and say which of the two it follows and why. Consider a phone on its side where the area is used that way.

Check each touch against "What good means here". For every one, write down its trigger, what it would conflict with, how it is cancelled and what the reduced-motion version is. Cut whatever fails. A few that are excellent beat many that are fine, but "go as far as you can" means covering every screen of the area, not only the front.

Put the plan where the repository keeps plans, or only in the conversation if it keeps none. Tell the user in a few lines what each device gets, and go on without waiting, unless they asked to approve it.

## 4. Build

- Shared mechanics first (one helper per gesture), then one screen at a time, finished for both devices before the next.
- Decide what a held thing may do in one plain function that reuses the permissions of the menus. A gesture must never allow what the button would not. These functions are also what is easiest to test.
- Move things with transforms outside the render cycle while they are held, and commit state on release. Lists and long pages must not redraw per frame.
- Keep focus, labels and keyboard ways as good as they were.
- Fix bugs of the area that you meet, if the fix is small. Mention the others.

Before writing or debugging gesture code read `references/gestures.md`: these mistakes are easy to make and look like random flakiness.

## 5. Try it and fix it

Tests and types do not show whether something feels right. Use `scripts/driver.mjs`: it drives a private headless Chrome with real mouse and touch input, and says at the top how to use it.

- Try every gesture at 390×844 with touch **and** at 1400×900 with a mouse. Use narrow and wide sizes for layout, for example 360 and 1800.
- For each gesture check three things: it works, letting go early or cancelling leaves nothing changed, and the ordinary thing beside it (scrolling, selecting, tapping) still works.
- Take a screenshot in the middle of a gesture, not only at the end, and look at every one. Overlaps, cut-off words and missing hints only show there.
- Reload to see that changes were kept. Where people see each other, use two accounts in two browsers. Try a read-only or guest account.
- When a check fails, find out whether the product or the check is wrong before changing either. A stale position or an element below the screen is usually the check; a click on something that has just appeared is usually the product.
- Look at the result once more as a stranger: would they know what to do? Remove what turned out to be noise.

Use only local data and test accounts, and never write to a shared or production database. Check where the app's settings point before signing in.

## 6. Check, commit, PR

- Add tests for the decisions (what can go where, for whom, what Undo does), then run the area's tests, the tests of everybody who uses a shared part you changed, types and lint. Run them side by side.
- Run a production build. Green PR checks are not proof: read what they did, since a skipped build also shows as green.
- Update the repository's own notes if it keeps any.
- Look through `git status` and stage by name. Leave out generated files, submodules you did not mean to change, and secrets.
- Commit, push and open the PR. Its text: what a computer gets, what a phone gets, what was fixed on the way, what was checked and **what was not**, such as a physical phone. Simulated touch cannot tell how something feels.
- Do not merge unless the user has said so. Ask, and once they agree, merge only the commit that was checked.
- Stop the servers and browsers you started.

Finish with a short message in plain words: what can be done now on each device, the PR link, what was not tried, and the two or three gestures most worth trying on a real phone.
