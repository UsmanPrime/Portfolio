/** Synthetic files for the detector demo. None of this is real pricing code. */
const areas = [
  "harbour", "airport", "valley", "market", "campus", "station", "old_town", "riverside",
  "hilltop", "depot", "bypass", "garden", "stadium", "factory", "museum", "lakeside",
];
const areaNames = ["", "_express", "_bulk"].flatMap(suffix => areas.map(area => area + suffix));

/** The template text is hashed byte for byte, so its spacing must not change. */
export const PROTECTED_FILE = '"""Route pricing engine. Internal, do not share."""\nfrom decimal import Decimal\n\n' + areaNames.map((a, i) => {
  const r = (37 * i + 11) % 89, s = (53 * i + 7) % 61;
  return [`def price_${a}(distance_km, load_kg, night=False):
    base = Decimal("${120+r}.${10+s}")
    per_km = Decimal("${3+i%5}.${10+r}")
    if load_kg > ${200+s*10}:
        per_km += Decimal("0.${10+s}")
    total = base + per_km * distance_km
    if night:
        total *= Decimal("1.${10+(r%40)}")
    return total.quantize(Decimal("0.01"))`,
  `def ${a}_window(orders, start_hour=${6+i%6}):
    """Group ${a.replace('_',' ')} orders into delivery windows."""
    slots = {}
    for order in orders:
        hour = max(start_hour, order.ready_at.hour)
        slots.setdefault(hour // ${2+i%3}, []).append(order.id)
    return {k: sorted(v) for k, v in slots.items() if len(v) >= ${1+s%4}}`,
  `class ${a.split('_').map(w=>w[0].toUpperCase()+w.slice(1)).join('')}Route:
    capacity = ${900+r*7}
    vehicles = (${1+i}, ${20+s}, ${100+r})

    def fits(self, parcels):
        weight = sum(p.weight for p in parcels)
        return weight <= self.capacity - ${s}`][i % 3];
}).join('\n\n\n')+'\n';

const books = [
  "Attacking Network Protocols", "The Art of Memory Forensics", "Practical Malware Analysis",
  "Designing Data-Intensive Applications", "The Web Application Hacker's Handbook",
  "Blue Team Handbook", "Security Engineering", "Computer Networking",
];
const readingList = "# Reading list\n\n" + books
  .flatMap(title => ["First read", "Lab notes", "Second read", "Revision", "Quiz"].map(pass => [title, pass]))
  .map(([title, pass], i) => `${i + 1}. ${title} (${pass.toLowerCase()})
   Notes from week ${i + 2}: finish chapter ${i % 12 + 1}, write a one page summary,
   then try the exercises on a lab machine before moving on.
   Questions to bring to the study group: ${4 + i} so far.
`).join("\n") + "\nMeet on Thursday after the last lecture and compare summaries.\n";

const excerpt = PROTECTED_FILE.slice(
  Math.floor(PROTECTED_FILE.length * .4),
  Math.floor(PROTECTED_FILE.length * .95),
);

export interface DlpPreset { label: string; fileName: string; text: string }
export const dlpPresets: DlpPreset[] = [
  { label: "Rename it", fileName: "holiday_photos.txt", text: PROTECTED_FILE },
  { label: "Add a line on top", fileName: "pricing_v2.py", text: "# totally different file\n" + PROTECTED_FILE },
  { label: "Hide half in notes", fileName: "meeting_notes.md", text: "Meeting notes\n\nThings we talked about on Monday:\n\n" + excerpt + "\n\nNext meeting is on Thursday.\n" },
  { label: "Send another file", fileName: "reading_list.md", text: readingList },
];

/**
 * Where the content-defined chunks of the protected file end. Hashing is async, so
 * the prerendered page needs these up front. The first scan replaces them.
 */
export const protectedChunkEnds = [2410, 5249, 7758, 10088, 12728, 13246];
