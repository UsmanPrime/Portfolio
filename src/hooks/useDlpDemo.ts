import { useCallback, useEffect, useRef, useState } from "react";
import { dlpPresets, protectedChunkEnds, PROTECTED_FILE } from "@/data/dlpSamples";
import {
  buildGearTable, createRegistry, describeVerdict, fingerprint, fixedBlocks, matchFingerprint,
} from "@/lib/dlpScan";
import type { ByteRange, ScanResult } from "@/lib/dlpScan";

const TYPING_PAUSE = 900;
const encode = (text: string) => new TextEncoder().encode(text);

/** The finished "Rename it" result: every byte of the protected file matches itself. */
const matching = (range: ByteRange) => ({ ...range, hash: "", hit: true });
const initialScan: ScanResult = {
  size: PROTECTED_FILE.length,
  blocks: fixedBlocks(PROTECTED_FILE.length).map(matching),
  chunks: protectedChunkEnds.map((end, index) => matching({ start: protectedChunkEnds[index - 1] ?? 0, end })),
  blockBytes: PROTECTED_FILE.length,
  chunkBytes: PROTECTED_FILE.length,
  reason: "exact",
};

let engine: Promise<(text: string) => Promise<ScanResult>> | undefined;
async function createEngine() {
  const gear = await buildGearTable();
  const registry = createRegistry(await fingerprint(encode(PROTECTED_FILE), gear));
  return async (text: string) => matchFingerprint(await fingerprint(encode(text), gear), registry);
}

/** File text, scan result and announcements shared by the hero and the editor. */
export function useDlpDemo() {
  const [file, setFile] = useState({ preset: 0, name: dlpPresets[0].fileName, text: dlpPresets[0].text, loads: 0 });
  const [scan, setScan] = useState(initialScan);
  const [failed, setFailed] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const run = useRef(0);
  const timer = useRef(0);

  /** Drop any scan or announcement still on its way. */
  const supersede = useCallback(() => {
    clearTimeout(timer.current);
    return ++run.current;
  }, []);
  const check = useCallback(async (text: string, announceAfter?: number) => {
    const id = supersede();
    try {
      engine ??= createEngine();
      const result = await (await engine)(text);
      if (id !== run.current) return; // A newer edit has already replaced this one.
      setScan(result);
      setFailed(false);
      if (announceAfter === undefined) return;
      const { title, detail } = describeVerdict(result);
      timer.current = window.setTimeout(() => setAnnouncement(`${title}. ${detail}`), announceAfter);
    } catch {
      engine = undefined;
      if (id === run.current) setFailed(true);
    }
  }, [supersede]);

  useEffect(() => {
    void check(dlpPresets[0].text);
    return () => { supersede(); };
  }, [check, supersede]);

  const loadPreset = (preset: number) => {
    const { fileName, text } = dlpPresets[preset];
    setFile(current => ({ preset, name: fileName, text, loads: current.loads + 1 }));
    void check(text, 0);
  };
  const edit = (text: string) => {
    setFile(current => ({ ...current, preset: -1, text }));
    void check(text, TYPING_PAUSE);
  };

  return { file, scan, failed, announcement, loadPreset, edit };
}
