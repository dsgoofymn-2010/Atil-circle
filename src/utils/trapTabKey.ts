import type { KeyboardEvent as ReactKeyboardEvent } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Chrome lets Tab leave a modal dialog for the document body before returning.
// Wrapping at the edges keeps keyboard focus inside the dialog at all times.
export function trapTabKey(
  dialog: HTMLElement | null,
  event: ReactKeyboardEvent<HTMLElement>,
) {
  if (!dialog || event.key !== "Tab") return;

  const focusable = Array.from(
    dialog.querySelectorAll<HTMLElement>(FOCUSABLE),
  ).filter((element) => element.getClientRects().length > 0);

  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (event.shiftKey) {
    if (active === first || !dialog.contains(active)) {
      event.preventDefault();
      last.focus();
    }
    return;
  }

  if (active === last || !dialog.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}
