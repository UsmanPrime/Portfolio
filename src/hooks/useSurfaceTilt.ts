import { useEffect, useRef } from "react";
import { useMotionPreference } from "./useMotionPreference";

/** Track a stationary frame so its moving portrait cannot shift the pointer coordinates. */
export function useSurfaceTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
    };
    const move = (event: PointerEvent) => {
      if (!pointer.matches || event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = element.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const x = (pointerX - bounds.left) / bounds.width * 2 - 1;
        const y = (pointerY - bounds.top) / bounds.height * 2 - 1;
        element.style.setProperty("--tilt-x", String(Math.max(-1, Math.min(1, -y))));
        element.style.setProperty("--tilt-y", String(Math.max(-1, Math.min(1, x))));
      });
    };
    const visibility = () => { if (document.hidden) reset(); };
    element.addEventListener("pointermove", move, { passive: true });
    element.addEventListener("pointerleave", reset);
    element.addEventListener("pointercancel", reset);
    pointer.addEventListener("change", reset);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      reset();
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("pointercancel", reset);
      pointer.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [reduced]);

  return ref;
}
