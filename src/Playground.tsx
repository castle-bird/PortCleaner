import { useRef, type CSSProperties } from "react";
import type { Program } from "./api";
import { COPY, type Lang } from "./i18n";
import Monster from "./Monster";

/** More than this would crowd the side space. */
const MAX_PLAYERS = 8;
/** Ports listed on a name tag before the rest become "외 N개". */
const TAG_PORTS = 3;

/** One big leap: squash, fly up, land with a small squash. Starts and ends at rest. */
const LEAP: Keyframe[] = [
  { offset: 0, transform: "translateY(0) scaleY(1)", easing: "ease-out" },
  { offset: 0.12, transform: "translateY(0) scaleY(0.75)", easing: "ease-out" },
  { offset: 0.5, transform: "translateY(-150px) scaleY(1.1)", easing: "ease-in" },
  { offset: 0.88, transform: "translateY(0) scaleY(0.85)" },
  { offset: 1, transform: "translateY(0) scaleY(1)" },
];
const LEAP_MS = 600;

/** Makes a monster leap once. Clicks while it is still in the air do nothing. */
function leap(player: HTMLElement) {
  const body = player.querySelector(".leap");
  if (!body || body.getAnimations().length > 0) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  body.animate(LEAP, LEAP_MS);
}

/** How the monster in a given slot walks: which side, how fast, and where it starts.
 *  Slots alternate sides and differ in pace, so the monsters spread out. */
function playStyle(slot: number) {
  return {
    side: slot % 2 ? "right" : "left",
    vars: {
      "--pace": `${9 + ((slot * 5) % 7)}s`,
      "--delay": `${-slot * 1.7}s`,
    } as CSSProperties,
  };
}

/**
 * Gives each program name a slot and keeps it for as long as the program runs, so
 * monsters never swap places when other programs start or stop. A newcomer takes the
 * lowest free slot; names beyond MAX_PLAYERS wait until one frees up.
 */
function useSlots(names: string[]): Map<string, number> {
  const slots = useRef(new Map<string, number>()).current;
  for (const name of [...slots.keys()]) {
    if (!names.includes(name)) slots.delete(name);
  }
  for (const name of names) {
    if (slots.size >= MAX_PLAYERS) break;
    if (slots.has(name)) continue;
    const taken = new Set(slots.values());
    let free = 0;
    while (taken.has(free)) free++;
    slots.set(name, free);
  }
  return slots;
}

interface Props {
  /** Programs whose monsters come out to play; one monster per program name. */
  programs: Program[];
  /** pid of the program whose clean button is armed: its monster gets scared too. */
  scaredPid: number | null;
  lang: Lang;
}

/**
 * Just for fun: in a wide window, the monsters of the running programs play in the
 * empty space beside the list, walking back and forth.
 * Hovering shows whose monster it is; clicking makes it leap.
 * Hidden in a narrow window (see App.css). Mouse-only decoration, so hidden from
 * screen readers and the tab order; the list itself has everything.
 */
export default function Playground({ programs, scaredPid, lang }: Props) {
  const t = COPY[lang];
  const portsByName = new Map<string, number[]>();
  for (const program of programs) {
    const ports = portsByName.get(program.name) ?? [];
    portsByName.set(program.name, ports.concat(program.ports.map((p) => p.port)));
  }
  const scared = programs.find((p) => p.pid === scaredPid)?.name;
  const slots = useSlots([...portsByName.keys()]);

  return (
    <div className="playground" aria-hidden>
      {[...slots].map(([name, slot]) => {
        const ports = portsByName.get(name) ?? [];
        const { side, vars } = playStyle(slot);
        const extra = ports.length - TAG_PORTS;
        return (
          <span
            key={name}
            className={`player ${side}`}
            style={vars}
            onClick={(e) => leap(e.currentTarget)}
          >
            <span className="nametag">
              {name} · {ports.slice(0, TAG_PORTS).join(", ")}
              {extra > 0 && t.playgroundExtra(extra)}
            </span>
            <span className="leap">
              <span className="hop">
                <Monster name={name} mood={scared === name ? "scared" : "idle"} />
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}
