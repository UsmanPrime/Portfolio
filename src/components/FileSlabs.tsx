import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import type { ScanResult } from "@/lib/dlpScan";

const SLAB_BYTES = 1024;
const MAX_SLABS = 18;
/** Slabs hold these places when motion is off, so only their color changes. */
const RESTING_COUNT = 13;

function placement(offset: number, blocked: boolean) {
  const spread = blocked ? 48 : 58;
  const lift = blocked ? 0 : -Math.cos(offset / 3) * 22;
  const depth = -(Math.abs(offset) ** 1.7) * (blocked ? 3 : 5);
  // Rounded so the server and every browser write the same style.
  return {
    "--x": `${(offset * spread).toFixed(1)}px`,
    "--y": `${lift.toFixed(1)}px`,
    "--z": `${depth.toFixed(1)}px`,
    "--r": `${(offset * (blocked ? -1.5 : -5)).toFixed(1)}deg`,
  };
}

/** The checked file as a row of 1 KiB slabs, built from CSS transforms. */
export default function FileSlabs({ scan }: { scan: ScanResult }) {
  const reduced = useMotionPreference();
  const slabs = useRef<HTMLDivElement>(null);
  const settled = useRef(scan);
  const firstScan = useRef(true);
  const count = Math.min(MAX_SLABS, Math.ceil(scan.size / SLAB_BYTES));
  const blocked = scan.reason !== null;
  const hits = [...scan.blocks, ...scan.chunks].filter(piece => piece.hit);

  useEffect(() => {
    if (scan === settled.current) return;
    settled.current = scan;
    // The first scan confirms what the prerendered page already shows.
    if (firstScan.current) { firstScan.current = false; return; }
    if (reduced) return;
    slabs.current?.querySelectorAll<HTMLElement>("[data-on]").forEach((slab, index) => {
      slab.animate(
        [{ translate: "0 -26px" }, { translate: "0 0" }],
        { duration: 340, delay: index * 16, easing: "cubic-bezier(.22,.7,.24,1)", fill: "backwards" },
      );
    });
  }, [scan, reduced]);

  return (
    <div className="file-scene" aria-hidden="true">
      <div ref={slabs} className="file-slabs">
        {Array.from({ length: MAX_SLABS }, (_, index) => {
          const start = index * SLAB_BYTES;
          const end = Math.min(scan.size, start + SLAB_BYTES);
          const on = index < count;
          const covered = Math.max(0, ...hits.map(hit => Math.min(end, hit.end) - Math.max(start, hit.start)));
          const offset = index - ((reduced ? RESTING_COUNT : count) - 1) / 2;
          return (
            <span
              key={index}
              className="file-slab"
              data-on={on || undefined}
              data-hit={(on && covered >= (end - start) / 2) || undefined}
              style={{ "--i": index, ...placement(offset, reduced || blocked) } as CSSProperties}
            >
              <span /><span /><span />
            </span>
          );
        })}
      </div>
    </div>
  );
}
