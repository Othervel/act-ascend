import { useRef } from "react";

/**
 * Use as a `ref` on a result or a new question (with tabIndex={-1}): takes keyboard focus when it appears, so screen readers
 * read it and keyboard students keep their place after the button they pressed is gone.
 */
export const focusOnMount = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

/** For a dialog opened without a Radix trigger: spread on its content so focus goes back to where it was on close. */
export function useReturnFocus() {
  const from = useRef<Element | null>(null);
  return {
    onOpenAutoFocus: () => { from.current = document.activeElement; },
    onCloseAutoFocus: (e: Event) => {
      e.preventDefault();
      // The button that opened it can be gone by now, such as one inside the More menu.
      const el = from.current?.isConnected && from.current !== document.body ? from.current : document.getElementById("main");
      if (el instanceof HTMLElement) el.focus({ preventScroll: true });
    },
  };
}
