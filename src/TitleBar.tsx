import { getCurrentWindow } from "@tauri-apps/api/window";
import { COPY, type Lang } from "./i18n";

interface Props {
  summary: string;
  lang: Lang;
  onToggleLang: () => void;
}

/** Replaces the Windows title bar: drag to move, double-click to maximize. */
export default function TitleBar({ summary, lang, onToggleLang }: Props) {
  const t = COPY[lang];
  return (
    <header className="titlebar" data-tauri-drag-region>
      <h1 data-tauri-drag-region>Port Cleaner</h1>
      <p data-tauri-drag-region>{summary}</p>
      <button className="lang" aria-label={t.switchLang} title={t.switchLang} onClick={onToggleLang}>
        <span className={lang === "ko" ? "on" : undefined}>KO</span>
        <span className={lang === "en" ? "on" : undefined}>EN</span>
      </button>
      <button aria-label={t.minimize} onClick={() => getCurrentWindow().minimize()}>
        <svg viewBox="0 0 10 10" aria-hidden>
          <path d="M1 8h8v1H1z" />
        </svg>
      </button>
      <button aria-label={t.maximize} onClick={() => getCurrentWindow().toggleMaximize()}>
        <svg viewBox="0 0 10 10" aria-hidden>
          <path d="M1 1h8v8H1zM2 3v5h6V3z" fillRule="evenodd" />
        </svg>
      </button>
      <button className="close" aria-label={t.close} onClick={() => getCurrentWindow().close()}>
        <svg viewBox="0 0 10 10" aria-hidden>
          <path d="M1 2l1-1 3 3 3-3 1 1-3 3 3 3-1 1-3-3-3 3-1-1 3-3z" />
        </svg>
      </button>
    </header>
  );
}
