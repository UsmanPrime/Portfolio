import { useEffect, useRef } from "react";
import { useMotionPreference } from "./useMotionPreference";

const revealTargets = [
  ".about-copy", ".projects-introduction", ".record-intro",
  ".experience-entry", ".skills-section .section-heading", ".skills-row", ".skills-proof",
  ".about-facts", ".cert-row", ".lab-layout > header", ".defense-console",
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
    const settings = getComputedStyle(root);
    const readTime = (token: string) => {
      const value = settings.getPropertyValue(token).trim();
      return parseFloat(value) * (value.endsWith("ms") ? 1 : 1000);
    };
    const duration = readTime("--motion-duration-slow");
    const stagger = readTime("--motion-stagger");
    const easing = settings.getPropertyValue("--motion-ease").trim();
    const rise = settings.getPropertyValue("--motion-rise").trim();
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
          { opacity: .84, translate: "0 " + rise },
          { opacity: 1, translate: "0 0" },
        ], { duration, delay: Math.min(count, 3) * stagger, easing });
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
