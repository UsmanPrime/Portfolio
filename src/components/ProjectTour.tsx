import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import type { ProjectImage, TourStep } from "@/data/caseStudies";
import { useMotionPreference } from "@/hooks/useMotionPreference";

const STEP_TIME = 6500;
const ZOOM_DELAY = 750;
const DRAG_THRESHOLD = 6;
// Keeps the tour from competing with the hero portrait. React 18 only passes the lowercase name through.
const lowPriority = { fetchpriority: "low" };

/** Scale 1 shows the full width of the screen. x and y are the offset in CSS pixels. */
interface Camera { scale: number; x: number; y: number }
interface Size { width: number; height: number }

const fullScreen: Camera = { scale: 1, x: 0, y: 0 };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Keep the image covering the whole window, so no empty space shows. */
function keepInside({ scale, x, y }: Camera, view: Size, image: ProjectImage): Camera {
  const height = view.width * image.height / image.width * scale;
  return {
    scale,
    x: clamp(x, view.width * (1 - scale), 0),
    y: clamp(y, Math.min(0, view.height - height), 0),
  };
}

function frameArea(view: Size, { image, area: [x, y, width, height] }: TourStep): Camera {
  const base = view.width / image.width;
  const pixels = Math.max(base, Math.min(
    view.width * .9 / width,
    view.height * .9 / height,
    view.width < 500 ? 1.5 : 1.6,
  ));
  return keepInside({
    scale: pixels / base,
    x: view.width / 2 - (x + width / 2) * pixels,
    y: view.height / 2 - (y + height / 2) * pixels,
  }, view, image);
}

/** The layout size, which unlike getBoundingClientRect ignores the 3D tilt. */
function measure(element: HTMLElement): Size {
  const { width, height } = getComputedStyle(element);
  return { width: parseFloat(width), height: parseFloat(height) };
}

function aim(pan: HTMLElement, { scale, x, y }: Camera) {
  pan.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  pan.style.setProperty("--zoom", String(scale));
}

function markStyle({ image, area: [x, y, width, height] }: TourStep) {
  const percent = (value: number, total: number) => `${(value / total * 100).toFixed(3)}%`;
  return {
    "--top": percent(y, image.height),
    "--right": percent(image.width - x - width, image.width),
    "--bottom": percent(image.height - y - height, image.height),
    "--left": percent(x, image.width),
  } as CSSProperties;
}

interface Drag { pointer: number; startX: number; startY: number; from: Camera; state: "pressed" | "moving" | "ignored" }

/** Mount with a key per project, so each one starts at its first step. */
export default function ProjectTour({ steps, children }: { steps: readonly TourStep[]; children?: ReactNode }) {
  const reduced = useMotionPreference();
  const [view, setView] = useState({ step: 0, near: false });
  const [free, setFree] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [stageWidth, setStageWidth] = useState(0);
  const [allImages, setAllImages] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const stage = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const windows = useRef<(HTMLDivElement | null)[]>([]);
  const pans = useRef<(HTMLDivElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const camera = useRef(fullScreen);
  const drag = useRef<Drag | null>(null);
  const still = useRef(reduced);
  const started = useRef(false);
  const zoomTimer = useRef(0);
  const elapsed = useRef(0);

  const last = steps.length - 1;
  const { step, near } = view;

  const goTo = useCallback((next: number) => {
    clearTimeout(zoomTimer.current);
    started.current = true;
    elapsed.current = 0;
    setAllImages(true);
    setView({ step: next, near: still.current });
    if (!still.current) zoomTimer.current = window.setTimeout(() => setView({ step: next, near: true }), ZOOM_DELAY);
  }, []);

  const levelDeck = () => {
    deck.current?.style.removeProperty("--turn");
    deck.current?.style.removeProperty("--tip");
  };

  useEffect(() => () => clearTimeout(zoomTimer.current), []);

  useEffect(() => {
    still.current = reduced;
    if (!reduced) return;
    // The first client render always reports motion off, so wait one tick for the real setting.
    const settle = window.setTimeout(() => {
      clearTimeout(zoomTimer.current);
      started.current = true;
      levelDeck();
      setView(current => ({ ...current, near: true }));
    });
    return () => clearTimeout(settle);
  }, [reduced]);

  // The first image loads with the page. The rest wait until the browser is idle.
  useEffect(() => {
    let idle = 0;
    const load = () => setAllImages(true);
    const loadWhenIdle = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(load, { timeout: 3000 });
      else load();
    };
    if (document.readyState === "complete") loadWhenIdle();
    else window.addEventListener("load", loadWhenIdle, { once: true });
    return () => {
      window.removeEventListener("load", loadWhenIdle);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const visibility = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting);
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        zoomTimer.current = window.setTimeout(() => setView({ step: 0, near: true }), ZOOM_DELAY);
      }
    }, { threshold: .3 });
    const size = new ResizeObserver(([entry]) => {
      setStageWidth(entry.contentRect.width);
    });
    visibility.observe(element);
    size.observe(element);
    return () => {
      visibility.disconnect();
      size.disconnect();
    };
  }, []);

  useEffect(() => {
    setFree(false);
    steps.forEach((item, index) => {
      const pan = pans.current[index];
      const frame = windows.current[index];
      if (!pan || !frame) return;
      const next = index === view.step && view.near ? frameArea(measure(frame), item) : fullScreen;
      if (index === view.step) camera.current = next;
      aim(pan, next);
    });
  }, [steps, view, stageWidth]);

  // Keep the current step visible when the strip scrolls sideways on small screens.
  useEffect(() => {
    const row = strip.current;
    const button = buttons.current[step];
    if (!row || !button || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: button.offsetLeft - 20, behavior: still.current ? "instant" : "smooth" });
  }, [step]);

  // The browser stops these frames in a hidden tab, and the effect stops them off screen.
  useEffect(() => {
    const button = buttons.current[step];
    if (!playing || !onScreen || !button) return;
    let before = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      elapsed.current += clamp(now - before, 0, 100);
      before = now;
      if (elapsed.current >= STEP_TIME) {
        if (step === last) setPlaying(false);
        else goTo(step + 1);
        return;
      }
      button.style.setProperty("--progress", String(elapsed.current / STEP_TIME));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      button.style.removeProperty("--progress");
    };
  }, [goTo, last, onScreen, playing, step]);

  const togglePlay = () => {
    setPlaying(!playing);
    setAnnouncement("");
    if (!playing) goTo(step === last ? 0 : step);
  };
  const pickStep = (index: number) => {
    const { title, text, proof } = steps[index];
    setPlaying(false);
    goTo(index);
    setAnnouncement(`Step ${index + 1} of ${steps.length}. ${title}. ${text}${proof ? ` ${proof}.` : ""}`);
  };
  const toggleZoom = () => {
    clearTimeout(zoomTimer.current);
    started.current = true;
    setPlaying(false);
    setView({ step, near: !near });
  };

  const press = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY, from: camera.current, state: "pressed" };
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (current?.pointer !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;
    if (current.state === "pressed") {
      if (Math.hypot(dx, dy) <= DRAG_THRESHOLD) return;
      const scrolling = event.pointerType === "touch" && Math.abs(dy) > Math.abs(dx);
      current.state = near && !scrolling ? "moving" : "ignored";
      if (current.state === "moving") {
        setPlaying(false);
        setFree(true);
        event.currentTarget.dataset.dragging = "";
      }
    }
    const pan = pans.current[step];
    if (current.state !== "moving" || !pan) return;
    const { scale, x, y } = current.from;
    camera.current = keepInside({ scale, x: x + dx, y: y + dy }, measure(event.currentTarget), steps[step].image);
    aim(pan, camera.current);
  };
  const release = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (current?.pointer !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    if (event.type === "pointerup" && current.state === "pressed") toggleZoom();
  };
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || drag.current || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    deck.current?.style.setProperty("--turn", `${((event.clientX - box.left) / box.width - .5) * 7}deg`);
    deck.current?.style.setProperty("--tip", `${((event.clientY - box.top) / box.height - .5) * -5}deg`);
  };

  return (
    <div className="tour">
      <div className="tour-show theme-dark">
        <div ref={stage} className="tour-stage" onPointerMove={tilt} onPointerLeave={levelDeck}>
          <div ref={deck} className="tour-deck">
            {steps.map((item, index) => {
              const depth = index - step;
              const active = depth === 0;
              const { image } = item;
              return (
                <div
                  key={item.title}
                  ref={element => { windows.current[index] = element; }}
                  className="tour-window"
                  data-place={active ? "front" : depth < 0 ? "past" : depth > 2 ? "hidden" : "behind"}
                  data-near={(active && near) || undefined}
                  data-free={(active && free) || undefined}
                  aria-hidden={!active}
                  style={{ "--ratio": (image.height / image.width).toFixed(5), "--depth": depth, zIndex: 10 - Math.abs(depth) } as CSSProperties}
                  onPointerDown={active ? press : undefined}
                  onPointerMove={active ? move : undefined}
                  onPointerUp={active ? release : undefined}
                  onPointerCancel={active ? release : undefined}
                >
                  <div ref={element => { pans.current[index] = element; }} className="tour-pan">
                    {(index === 0 || allImages) && (
                      <img src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" draggable={false} {...lowPriority} />
                    )}
                    <div className="tour-mark" style={markStyle(item)} />
                  </div>
                </div>
              );
            })}
          </div>
          <button type="button" className="tour-button tour-zoom" onClick={toggleZoom}>
            {near ? "See the full screen" : "Zoom in"}
          </button>
        </div>
        <div ref={strip} className="tour-steps" role="group" aria-label="Tour steps">
          {steps.map(({ title }, index) => (
            <button
              key={title}
              ref={element => { buttons.current[index] = element; }}
              type="button"
              aria-current={index === step ? "step" : undefined}
              data-done={index < step || (index === step && !playing) || undefined}
              onClick={() => pickStep(index)}
            >
              {title}
            </button>
          ))}
        </div>
        {/* Every caption shares one grid cell, so the panel keeps the height of the longest. */}
        <div className="tour-captions">
          {steps.map(({ title, text, proof }, index) => (
            <div key={title} data-current={index === step || undefined}>
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
              {proof && <b>{proof}</b>}
            </div>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{announcement}</p>
      <div className="tour-actions">
        <button type="button" className="tour-button theme-dark" onClick={togglePlay}>
          {playing ? "Pause" : "Play the tour"}
        </button>
        {children}
      </div>
    </div>
  );
}
