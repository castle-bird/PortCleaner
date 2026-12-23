import { useEffect, useState } from "react";
import { cleanProgram, setLocale, type Program } from "./api";
import { COPY, detectLang, formatStopError, saveLang, type Lang } from "./i18n";
import Playground from "./Playground";
import ProgramCard from "./ProgramCard";
import TitleBar from "./TitleBar";
import { useConfirm } from "./useConfirm";
import { usePrograms } from "./usePrograms";
import "./App.css";

/** How long the clean button waits for its confirming press. */
const CONFIRM_MS = 2500;
/** Length of the card's shatter animation in App.css. */
const BREAK_MS = 620;

function matches(program: Program, query: string): boolean {
  return (
    program.name.toLowerCase().includes(query) ||
    program.ports.some((p) => String(p.port).includes(query))
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(detectLang);
  const t = COPY[lang];
  const [message, setMessage] = useState("");
  const { programs, refresh } = usePrograms(setMessage);
  const { armed, confirm } = useConfirm<number>(CONFIRM_MS);
  const [query, setQuery] = useState("");
  const [showLocked, setShowLocked] = useState(false);
  const [showOthers, setShowOthers] = useState(false);
  /** pid of the card that is playing its shatter animation. */
  const [breaking, setBreaking] = useState<number | null>(null);

  useEffect(() => {
    saveLang(lang);
    setLocale(lang).catch(() => {});
  }, [lang]);

  function onToggleLang() {
    setLang((prev) => (prev === "ko" ? "en" : "ko"));
    setMessage("");
  }

  async function onClean(program: Program) {
    if (!confirm(program.pid)) return;
    try {
      await cleanProgram(program.pid);
      setBreaking(program.pid);
      setMessage(t.cleanedMsg(program.name, program.ports.map((p) => p.port).join(", ")));
      await new Promise((r) => setTimeout(r, BREAK_MS));
    } catch (e) {
      setMessage(formatStopError(lang, String(e), program.name));
    }
    await refresh();
    setBreaking(null);
  }

  const q = query.trim().toLowerCase();
  const all = programs ?? [];
  const mine = all.filter((p) => !p.locked);
  const myServers = mine.filter((p) => p.dev).length;
  const shown = (showLocked ? all : mine).filter((p) => !q || matches(p, q));
  // Dev servers stay on top; everything else folds away unless the user is looking for it.
  const servers = shown.filter((p) => p.dev);
  const others = shown.filter((p) => !p.dev);
  const othersOpen = showOthers || showLocked || q !== "";

  const card = (program: Program) => (
    <ProgramCard
      key={program.pid}
      program={program}
      query={q}
      armed={armed === program.pid}
      breaking={breaking === program.pid}
      busy={breaking !== null}
      lang={lang}
      onClean={() => onClean(program)}
    />
  );

  return (
    <div className="shell">
      <TitleBar
        summary={programs ? t.summary(myServers, mine.length - myServers) : ""}
        lang={lang}
        onToggleLang={onToggleLang}
      />
      <Playground programs={mine} scaredPid={armed} lang={lang} />
      <div className="app">
        <div className="tools">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
          />
          <button onClick={refresh}>{t.refresh}</button>
          <button aria-pressed={showLocked} onClick={() => setShowLocked(!showLocked)}>
            {showLocked ? t.systemHide : t.systemShow(all.length - mine.length)}
          </button>
        </div>

        <main className="panel">
          {programs === null ? (
            <p className="empty">{t.scanning}</p>
          ) : shown.length === 0 ? (
            <p className="empty">{q ? t.emptySearch : t.emptyAll}</p>
          ) : (
            <>
              <h2>{t.devHeading(servers.length)}</h2>
              {servers.length > 0 ? <ul>{servers.map(card)}</ul> : <p className="none">{t.noDev}</p>}
              {others.length > 0 && (
                <button className="fold" aria-expanded={othersOpen} onClick={() => setShowOthers(!othersOpen)}>
                  {t.othersFold(others.length)}
                </button>
              )}
              {othersOpen && <ul>{others.map(card)}</ul>}
            </>
          )}
        </main>

        <p className="status" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}
