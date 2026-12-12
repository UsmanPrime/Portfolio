import { useEffect } from "react";
import type { RefObject } from "react";

/** Report the down state before mobile browsers dispatch their synthetic click. */
export function useTouchPress(root: RefObject<HTMLElement>) {
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let pressed: { target: Element; pointerId: number } | undefined;

    const clear = () => {
      pressed?.target.removeAttribute("data-touch-pressed");
      pressed = undefined;
    };
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !event.isPrimary || !(event.target instanceof Element)) return;
      const target = event.target.closest("button:not(:disabled), a[href], summary");
      if (!target || !element.contains(target)) return;
      clear();
      pressed = { target, pointerId: event.pointerId };
      target.setAttribute("data-touch-pressed", "");
    };
    const release = (event: PointerEvent) => {
      if (event.pointerId === pressed?.pointerId) clear();
    };

    element.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", release, { passive: true });
    window.addEventListener("blur", clear);
    return () => {
      clear();
      element.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", clear);
    };
  }, [root]);
}
