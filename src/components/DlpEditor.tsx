import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { rootSentinelLinks } from "@/data/caseStudies";
import { formatNumber } from "@/lib/dlpScan";
import type { Piece, ScanResult } from "@/lib/dlpScan";

const MAX_CHARACTERS = 60000;
const DENSE_RAIL = 64;

interface RailProps {
  title: string;
  kind: string;
  pieces: Piece[];
  matched: number;
  size: number;
  onSelect: (event: MouseEvent, piece: Piece, label: string) => void;
}
function PieceRail({ title, kind, pieces, matched, size, onSelect }: RailProps) {
  return (
    <div className="piece-rail" role="group" aria-label={title}>
      <p><strong>{title}</strong><span>{formatNumber(matched)} of {formatNumber(size)} bytes</span></p>
      <div className="piece-cells" data-dense={pieces.length > DENSE_RAIL || undefined}>
        {pieces.map((piece, index) => (
          <button
            key={index}
            type="button"
            style={{ flexGrow: piece.end - piece.start }}
            data-hit={piece.hit || undefined}
            aria-label={`${kind} ${index + 1}, ${piece.hit ? "matches" : "no match"}`}
            onClick={event => onSelect(event, piece, `${kind} ${index + 1}`)}
          />
        ))}
      </div>
    </div>
  );
}

interface EditorProps {
  file: { name: string; text: string; loads: number };
  scan: ScanResult;
  onEdit: (text: string) => void;
}
export default function DlpEditor({ file, scan, onEdit }: EditorProps) {
  const editor = useRef<HTMLTextAreaElement>(null);
  const [selected, setSelected] = useState<{ scan: ScanResult; text: string }>();

  useEffect(() => {
    if (file.loads && editor.current) editor.current.scrollTop = 0;
  }, [file.loads]);

  const selectPiece = (event: MouseEvent, piece: Piece, label: string) => {
    const hash = piece.hash && ` SHA-256 ${piece.hash.slice(0, 24)}…`;
    setSelected({
      scan,
      text: `${label}: bytes ${formatNumber(piece.start)} to ${formatNumber(piece.end)}, ${piece.hit ? "found in the registry" : "not in the registry"}.${hash}`,
    });
    const area = editor.current;
    if (!area) return;
    // Pieces are byte ranges, while the text area counts UTF-16 characters.
    const bytes = new TextEncoder().encode(area.value);
    const characters = (end: number) => new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes.subarray(0, end)).length;
    const start = characters(piece.start);
    area.setSelectionRange(start, characters(piece.end));
    const line = area.value.slice(0, start).split("\n").length - 1;
    area.scrollTop = area.scrollHeight * line / area.value.split("\n").length - 12;
    area.scrollLeft = 0;
    // Focus makes the selection visible. Keyboard users keep their place in the rail.
    if (event.detail > 0 && window.matchMedia("(hover: hover)").matches) area.focus({ preventScroll: true });
  };

  return (
    <section id="edit-file" className="section-dense" aria-labelledby="edit-file-heading">
      <div className="layout-container">
        <div className="content-standard dlp-editor">
          <header>
            <h2 id="edit-file-heading" className="section-title">Edit the file yourself</h2>
            <p>This runs two of the checks from RootSentinel, a data loss prevention gateway I led. Fixed blocks catch exact copies. Chunks cut by content still match after text is added or moved.</p>
            <p>Some excerpts get past these two, so the full app adds more checks. The sample code is synthetic and nothing you type leaves this page.</p>
            <p className="dlp-editor-links">
              <a href={rootSentinelLinks.live} target="_blank" rel="noopener noreferrer">Open RootSentinel</a>
              <a href={rootSentinelLinks.source} target="_blank" rel="noopener noreferrer">Source code</a>
            </p>
          </header>
          <div>
            <div className="dlp-file">
              <label htmlFor="dlp-file-text"><span className="sr-only">Contents of </span>{file.name}</label>
              <span>{formatNumber(scan.size)} bytes</span>
            </div>
            <textarea
              ref={editor}
              id="dlp-file-text"
              value={file.text}
              onChange={event => onEdit(event.target.value)}
              maxLength={MAX_CHARACTERS}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
            />
            <PieceRail title="Fixed 1 KiB blocks" kind="Block" pieces={scan.blocks} matched={scan.blockBytes} size={scan.size} onSelect={selectPiece} />
            <PieceRail title="Chunks cut by content" kind="Chunk" pieces={scan.chunks} matched={scan.chunkBytes} size={scan.size} onSelect={selectPiece} />
            <p className="piece-info" aria-live="polite">
              {selected?.scan === scan ? selected.text : "Red pieces match the protected file. Select any piece to see its bytes."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
