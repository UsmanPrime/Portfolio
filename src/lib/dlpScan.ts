/**
 * Browser port of three RootSentinel rules: rs-fixed-sha256-v1, rs-cdc-gear-v1
 * and the rs-policy-v2 defaults. The constants must stay equal to the gateway's,
 * or the same bytes would hash into different pieces.
 */
const BLOCK_BYTES = 1024;
const CHUNK_MIN = 512;
const CHUNK_TARGET = 2048;
const CHUNK_MAX = 8192;
const MASK_SMALL = 0x0000D93003530000n;
const MASK_LARGE = 0x0000D90003500000n;
const WORD_MASK = (1n << 64n) - 1n;
const GEAR_SEED = "RootSentinel rs-cdc-gear-v1 gear table";
const FIXED_LIMIT = 1024;
const CHUNK_LIMIT = 2048;

export interface ByteRange { start: number; end: number }
export interface Piece extends ByteRange { hash: string; hit: boolean }
/** Why a file is blocked, or null when policy allows it. */
export type BlockReason = "exact" | "fixed" | "chunks" | null;

interface HashedRange extends ByteRange { hash: string }
export interface Fingerprint {
  size: number;
  whole: string;
  blocks: HashedRange[];
  chunks: HashedRange[];
}
export interface Registry {
  whole: string;
  blocks: ReadonlySet<string>;
  chunks: ReadonlySet<string>;
}
export interface ScanResult {
  size: number;
  blocks: Piece[];
  chunks: Piece[];
  blockBytes: number;
  chunkBytes: number;
  reason: BlockReason;
}

export const formatNumber = (value: number) => value.toLocaleString("en-US");

async function sha256(bytes: BufferSource) {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
}

/** 256 pseudo-random words: SHA-256(seed + big-endian counter), split into 64-bit values. */
export async function buildGearTable(): Promise<bigint[]> {
  const seed = new TextEncoder().encode(GEAR_SEED);
  const gear: bigint[] = [];
  for (let counter = 0; counter < 64; counter++) {
    const input = new Uint8Array(seed.length + 4);
    input.set(seed);
    input[input.length - 1] = counter;
    const words = new DataView(await crypto.subtle.digest("SHA-256", input));
    for (let offset = 0; offset < 32; offset += 8) gear.push(words.getBigUint64(offset));
  }
  return gear;
}

export function fixedBlocks(size: number): ByteRange[] {
  return Array.from({ length: Math.ceil(size / BLOCK_BYTES) }, (_, index) => ({
    start: index * BLOCK_BYTES,
    end: Math.min(size, (index + 1) * BLOCK_BYTES),
  }));
}

/** Cut where a rolling hash of the content says so, so cuts move with the text. */
export function contentChunks(bytes: Uint8Array, gear: readonly bigint[]): ByteRange[] {
  const chunks: ByteRange[] = [];
  let start = 0;
  while (bytes.length - start > CHUNK_MIN) {
    const limit = Math.min(start + CHUNK_MAX, bytes.length);
    let hash = 0n;
    let end = limit;
    for (let position = start + CHUNK_MIN; position < limit; position++) {
      hash = ((hash << 1n) + gear[bytes[position]]) & WORD_MASK;
      const mask = position - start < CHUNK_TARGET ? MASK_SMALL : MASK_LARGE;
      if (!(hash & mask)) { end = position; break; }
    }
    chunks.push({ start, end });
    start = end;
  }
  if (start < bytes.length) chunks.push({ start, end: bytes.length });
  return chunks;
}

export async function fingerprint(bytes: Uint8Array<ArrayBuffer>, gear: readonly bigint[]): Promise<Fingerprint> {
  const hashAll = (ranges: ByteRange[]) => Promise.all(ranges.map(async range => ({
    ...range,
    hash: await sha256(bytes.subarray(range.start, range.end)),
  })));
  const [whole, blocks, chunks] = await Promise.all([
    sha256(bytes),
    hashAll(fixedBlocks(bytes.length)),
    hashAll(contentChunks(bytes, gear)),
  ]);
  return { size: bytes.length, whole, blocks, chunks };
}

export function createRegistry(source: Fingerprint): Registry {
  return {
    whole: source.whole,
    blocks: new Set(source.blocks.map(block => block.hash)),
    chunks: new Set(source.chunks.map(chunk => chunk.hash)),
  };
}

export function matchFingerprint(file: Fingerprint, registry: Registry): ScanResult {
  const mark = (ranges: HashedRange[], known: ReadonlySet<string>): Piece[] =>
    ranges.map(range => ({ ...range, hit: known.has(range.hash) }));
  const matched = (pieces: Piece[]) =>
    pieces.reduce((total, piece) => total + (piece.hit ? piece.end - piece.start : 0), 0);
  const blocks = mark(file.blocks, registry.blocks);
  const chunks = mark(file.chunks, registry.chunks);
  const blockBytes = matched(blocks);
  const chunkBytes = matched(chunks);
  let reason: BlockReason = null;
  if (file.whole === registry.whole) reason = "exact";
  else if (blockBytes >= FIXED_LIMIT) reason = "fixed";
  else if (chunkBytes >= CHUNK_LIMIT) reason = "chunks";
  return { size: file.size, blocks, chunks, blockBytes, chunkBytes, reason };
}

export function describeVerdict({ size, blockBytes, chunkBytes, reason }: ScanResult) {
  const title = reason ? "Blocked" : size ? "Allowed" : "Empty";
  let detail: string;
  if (reason === "exact") {
    detail = "Same SHA-256 as the protected file. The name is never trusted, only the bytes.";
  } else if (reason === "fixed") {
    detail = `${formatNumber(blockBytes)} bytes sit in blocks copied from the protected file. One full block, 1,024 bytes, is enough to stop it.`;
  } else if (reason === "chunks") {
    detail = `Fixed blocks miss because the text moved. Chunks cut by content move with it, so ${formatNumber(chunkBytes)} bytes still match.`;
  } else if (!size) {
    detail = "There is nothing to check yet.";
  } else if (blockBytes + chunkBytes) {
    detail = `Only ${formatNumber(Math.max(blockBytes, chunkBytes))} bytes match, which is under the limit.`;
  } else {
    detail = "No piece of this file is in the registry, so it can be released.";
  }
  return { title, detail };
}
