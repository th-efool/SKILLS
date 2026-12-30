# Gesture mistakes that cost time

Each of these really happened. Look here first when a gesture is "sometimes" wrong.

## Touch
- **The click after a gesture.** A finger's click comes after `pointerup` and lands on whatever is there by then. If a hold opened a menu, or a double tap made the content grow, the click presses the new thing. Cancel it at its `touchend` with `preventDefault` (a listener that is not passive), not by catching the click later.
- **The browser's own swipe back.** A sideways drag that turns a page back can fire together with the browser's, so two pages are left. Once the drag is yours, `preventDefault` its `touchmove`; the listener has to be `{ passive: false }`. Leave the outer 20px of the screen to the system.
- **`touch-action` decides at touchstart.** Changing it during a gesture does nothing. Set `pan-y` on what is swiped sideways and `none` only on what never scrolls. To stop the scrolling after a hold, a non-passive `touchmove` listener must already be there when the finger comes down.
- **Decide the direction once.** Wait for about 10px, compare x with y, then keep to it. If it is vertical, let go for good and let the page scroll.
- **Inner scrollers.** Something that is pulled closed must check that nothing between the finger and itself is scrolled down, and leave sliders, crops, drawings and sideways lists alone.
- **`pointercancel` and `touchcancel`** are normal. They put everything back and commit nothing.
- **iOS.** Holding selects text and shows a callout: `-webkit-touch-callout: none` and `user-select: none` on what can be held. iPhone Safari has no vibration and cannot lock rotation.

## Mouse
- **Text must stay selectable.** Where words can be dragged, need a short rest (about 300ms) before lifting. Elsewhere lift after a few pixels.
- **Native drag.** Images and links start their own; prevent `dragstart`.
- **Double-click and double tap.** Some phones also send `dblclick`. Handle one, ignore the other for a moment, or it toggles twice.

## Everything
- **Speed** comes from the last ~80ms before letting go, not the whole way. Close or move on by distance **or** speed, and not when the hand was already going back.
- **Something else changed meanwhile.** New data may arrive while something is held. Look things up again on release.
- **Refs inside dialogs and portals** are not set when a parent's effect runs. Return a callback ref from hooks that attach listeners.
- **Transforms make a containing block.** `position: fixed` children of a moving page move with it. Draw what is held and its drop places in a portal, above dialogs.
- **Drop places must be on the screen.** Measure against the visible area, not a container that may be taller than it.
- **Clean up** when unmounted in the middle of a gesture: listeners, frames, attributes on `html`.
- **One Esc, one thing.** The held thing first, then menus, then dialogs, the page last.
- **Overshoot** only for small things. Large surfaces settle without bouncing.
