/** How the little monster feels: sleeping (system), scared (about to be cleaned) or just idle. */
export type Mood = "idle" | "scared" | "asleep";

// 9x9 pixel bodies. Row 0 is kept free for horns and row 8 for feet.
const BODIES = [
  ["         ", "  #####  ", " ####### ", " ####### ", " ####### ", " ####### ", " ####### ", "  #####  ", "         "],
  ["         ", " ####### ", " ####### ", " ####### ", " ####### ", " ####### ", " ####### ", " ####### ", "         "],
  ["         ", "  #####  ", " ####### ", " ####### ", " ####### ", " ####### ", " ####### ", " ####### ", " # # # # "],
  ["         ", "   ###   ", "  #####  ", "  #####  ", " ####### ", " ####### ", " ####### ", "  #####  ", "         "],
];
const INK = "#07080f";
const WHITE = "#f4f0e0";

/** Stable number for a program name; picks the monster's looks. */
function nameHash(name: string): number {
  let hash = 2166136261;
  for (const ch of name.toLowerCase()) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619) >>> 0;
  return hash;
}

/**
 * A pixel monster made from a program's name: same name, same monster.
 * Shape, horns, feet, eyes, mouth and color each come from different bits of the name's hash.
 */
export default function Monster({ name, mood = "idle" }: { name: string; mood?: Mood }) {
  const hash = nameHash(name);
  const trait = (shift: number, count: number) => ((hash >>> shift) & 7) % count;

  const body = BODIES[trait(0, 4)];
  const color = mood === "asleep" ? "#7d829e" : `hsl(${hash % 360} 80% 66%)`;
  const cells: [number, number][] = [];
  body.forEach((row, y) => [...row].forEach((c, x) => c === "#" && cells.push([x, y])));

  const top = body[1];
  const horns = [[], [top.indexOf("#"), top.lastIndexOf("#")], [4], [3, 5]][trait(3, 4)];
  horns.forEach((x) => cells.push([x, 0]));
  if (body[8].trim() === "") [[], [2, 6], [3, 5]][trait(6, 3)].forEach((x) => cells.push([x, 8]));

  const eyeKind = trait(9, 4); // 0 dots, 1 tall, 2 big, 3 one big eye
  const eyeX = eyeKind === 3 ? [4] : trait(12, 2) ? [2, 6] : [3, 5];
  const eyes: React.ReactNode[] = [];
  const dot = (x: number, y: number, w: number, h: number, fill: string) =>
    eyes.push(<rect key={eyes.length} x={x} y={y} width={w} height={h} fill={fill} />);
  for (const x of eyeX) {
    if (mood === "asleep") dot(x - (eyeKind === 3 ? 1 : 0), 4, eyeKind === 3 ? 3 : 1, 1, INK);
    else if (mood === "scared" || eyeKind >= 2) {
      // White eye with a pupil; a scared monster's pupils shrink to the top.
      const wide = eyeKind === 3 ? 3 : 2;
      const left = eyeKind === 3 ? x - 1 : x < 4 ? x : x - 1;
      dot(left, 3, wide, 2, WHITE);
      dot(eyeKind === 3 ? x : x < 4 ? left + 1 : left, mood === "scared" ? 3 : 4, 1, 1, INK);
    } else dot(x, eyeKind === 1 ? 3 : 4, 1, eyeKind === 1 ? 2 : 1, INK);
  }

  const mouthKind = mood === "scared" ? 4 : mood === "asleep" ? 0 : trait(15, 4);
  const mouth = [
    null,
    <rect key="m" x="3" y="6" width="3" height="1" fill={INK} />,
    <rect key="m" x="4" y="6" width="1" height="1" fill={INK} />,
    <path key="m" d="M3 6h1v1h-1zM5 6h1v1h-1z" fill={WHITE} />,
    <rect key="m" x="4" y="6" width="1" height="2" fill={INK} />,
  ][mouthKind];

  return (
    <svg className={`monster ${mood}`} viewBox="-1 -1 11 11" shapeRendering="crispEdges" aria-hidden>
      <g fill={color}>
        {cells.map(([x, y]) => (
          <rect key={`${x},${y}`} x={x} y={y} width="1" height="1" />
        ))}
      </g>
      {/* A light pixel on top and a shaded bottom row give the body some depth. */}
      <rect x="2" y="2" width="1" height="1" fill="#fff" opacity="0.45" />
      <rect x="1" y="7" width="7" height="1" fill={INK} opacity="0.18" />
      <g className="eyes" style={{ animationDelay: `${-(hash % 4500)}ms` }}>
        {eyes}
      </g>
      {mouth}
      {mood === "scared" && <rect x="8" y="1" width="1" height="2" fill="#7fd8ff" />}
    </svg>
  );
}
