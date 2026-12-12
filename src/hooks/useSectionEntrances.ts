import { useEffect, useRef } from "react";
import { useMotionPreference } from "./useMotionPreference";

const revealTargets = [
  ".about-copy", ".projects-introduction", ".record-intro",
  ".experience-entry", ".skills-section .section-heading", ".skills-proof",
  ".about-facts", ".cert-group", ".lab-layout > header", ".defense-console",
  ".resume-file", ".contact-details", ".contact-form-panel",
].join(",");

export function useSectionEntrances() {
  const ref = useRef<HTMLElement>(null);
  const seen = useRef(new WeakSet<Element>());
  const reduced = useMotionPreference();

  useEffect(() => {
    const root = ref.current;
    const completed = seen.current;
    if (!root || reduced || !("IntersectionObserver" in window)) return;
    const pending = new Set<Element>();
    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      const groups = new Map<Element | null, number>();
      entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
        observer.unobserve(target);
        pending.delete(target);
        completed.add(target);
        if (target.contains(document.activeElement)) return;
        const count = groups.get(target.parentElement) ?? 0;
        groups.set(target.parentElement, count + 1);
        const animation = target.animate([
          { opacity: .32, translate: "0 24px" },
          { opacity: 1, translate: "0 0" },
        ], { duration: 540, delay: Math.min(count, 2) * 65, easing: "cubic-bezier(.22,.7,.24,1)" });
        animations.set(target, animation);
        animation.onfinish = () => animations.delete(target);
      });
    }, { rootMargin: "0px 0px -36px" });

    const register = () => {
      pending.forEach(element => {
        if (!root.contains(element)) {
          observer.unobserve(element);
          pending.delete(element);
        }
      });
      root.querySelectorAll(revealTargets).forEach(element => {
        if (completed.has(element) || pending.has(element)) return;
        pending.add(element);
        observer.observe(element);
      });
    };
    register();
    const mutations = new MutationObserver(records => {
      if (records.some(record => [...record.addedNodes, ...record.removedNodes].some(node => node instanceof Element))) register();
    });
    mutations.observe(root, { childList: true, subtree: true });
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        const item = event.target.closest(revealTargets);
        if (item) animations.get(item)?.cancel();
      }
    };
    root.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      animations.forEach(animation => animation.cancel());
      root.removeEventListener("focusin", onFocus);
    };
  }, [reduced]);

  return ref;
}
