# Fix: Add Stock product list cannot be scrolled

## Problem
In Stock → Godowns → select godown → Add Stock, the product dropdown shows only the first few products. Mouse-wheel / trackpad scrolling does not work, and on shorter screens the bottom of the list falls off-screen, so users must type a product name to find it.

## Fix (one shared component: the product picker)
1. Let the product list open inside the Add Stock window, so the window's scroll-lock no longer blocks wheel and trackpad scrolling.
2. Cap the list height to the space actually available on screen, so the last products and the scrollbar are always visible.
3. Keep scrolling contained in the list (page behind does not move) and show a visible scrollbar.

Search, keyboard selection, the phone version (full-screen sheet), and what gets saved stay exactly as they are.

## Also affected (same picker)
New Order's dealer/product picker benefits from the same fix; behaviour otherwise unchanged.

## Touch screens
Phones already open a separate full-screen list that scrolls by finger. Tablets and touch laptops use the same dropdown as computers, so this fix restores finger swipe scrolling for them too.

## Checks
- Touch: tablet-sized window with touch input; swipe the list to the last product and tap it. Phone size: confirm the full-screen list still scrolls.
- Browser: open Add Stock at desktop and a short (≈650px tall) window; scroll to the last product with the mouse wheel and select it.
- Confirm New Order picker still opens, searches and selects.
- Clean build and existing tests pass. Not published.

## Technical details
- File: `src/components/ui/entity-picker.tsx` (desktop `PopoverContent` branch only).
- Portal container: on open, resolve `triggerRef.current.closest('[role="dialog"]')` and pass it to the Popover portal (add a `container` prop pass-through in `src/components/ui/popover.tsx` if missing).
- List: `max-height: min(<current maxHeight>, calc(var(--radix-popover-content-available-height) - search/footer height))`, add `overscroll-contain`; set `collisionPadding` on PopoverContent.
- No data, permission, schema or stock-logic changes.
