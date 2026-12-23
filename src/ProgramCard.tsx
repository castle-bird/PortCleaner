import { useState, type CSSProperties } from "react";
import type { Program } from "./api";
import { COPY, type Lang } from "./i18n";
import Monster from "./Monster";

/** Ports shown on a card before the rest fold into a "+N" button. */
const MAX_CHIPS = 8;

/** Pixel shards that fly off a card when it is cleaned. Positions are fixed, not random. */
const SHARDS = Array.from({ length: 14 }, (_, i) => ({
  "--x": `${4 + ((i * 37) % 92)}%`,
  "--y": `${15 + ((i * 53) % 70)}%`,
  "--dx": `${((i * 29) % 41) - 20}px`,
  "--up": `${-6 - ((i * 17) % 14)}px`,
  "--down": `${22 + ((i * 23) % 20)}px`,
  "--spin": `${((i * 71) % 180) - 90}deg`,
  "--size": `${4 + ((i * 13) % 3) * 2}px`,
})) as CSSProperties[];

interface Props {
  program: Program;
  /** Lowercased search text; matching port numbers are highlighted. */
  query: string;
  /** The clean button was pressed once and waits for the confirming press. */
  armed: boolean;
  /** The program was just stopped and the card is playing its shatter animation. */
  breaking: boolean;
  /** Some card is being cleaned, so clean buttons are off for a moment. */
  busy: boolean;
  lang: Lang;
  onClean: () => void;
}

export default function ProgramCard({ program, query, armed, breaking, busy, lang, onClean }: Props) {
  const [unfolded, setUnfolded] = useState(false);
  const t = COPY[lang];
  const { ports } = program;
  const foldable = ports.length > MAX_CHIPS;
  const chips = foldable && !unfolded ? ports.slice(0, MAX_CHIPS - 1) : ports;
  const publicCount = ports.filter((p) => p.public).length;
  const classes = ["card", program.locked && "locked", breaking && "breaking"].filter(Boolean).join(" ");

  return (
    <li className={classes}>
      <Monster name={program.name} mood={program.locked ? "asleep" : armed ? "scared" : "idle"} />
      <div className="info">
        <p title={program.path}>
          <b>{program.name}</b>
          <small>
            {t.portMeta(program.pid, ports.length)}
            {publicCount > 0 && <em>{t.publicMeta(publicCount)}</em>}
          </small>
        </p>
        <ul className="chips">
          {chips.map((p) => (
            <li
              key={p.port}
              className={[p.public && "public", query && String(p.port).includes(query) && "hit"]
                .filter(Boolean)
                .join(" ")}
              title={p.public ? t.portPublicTitle : t.portLocalTitle}
            >
              {p.port}
            </li>
          ))}
          {foldable && (
            <li>
              <button className="more" onClick={() => setUnfolded(!unfolded)}>
                {unfolded ? t.foldMore : `+${ports.length - chips.length}`}
              </button>
            </li>
          )}
        </ul>
      </div>
      {program.locked ? (
        <span className="tag">{t.systemTag}</span>
      ) : (
        <button className={armed ? "danger" : "clean"} disabled={busy} onClick={onClean}>
          {armed ? t.confirmClean : t.clean}
        </button>
      )}
      {breaking && (
        <span className="shards" aria-hidden>
          {SHARDS.map((style, i) => (
            <i key={i} style={style} />
          ))}
        </span>
      )}
    </li>
  );
}
