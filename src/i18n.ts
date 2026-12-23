export type Lang = "ko" | "en";

const STORAGE_KEY = "port-cleaner.lang";

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ko" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors and fall back to browser locale.
  }
  return navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en";
}

export function saveLang(lang: Lang): void {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors.
  }
}

export const COPY = {
  ko: {
    summary: (servers: number, others: number) => `개발 서버 ${servers}개 · 그 밖 ${others}개`,
    searchPlaceholder: "포트 번호나 프로그램 이름",
    searchAria: "포트 번호나 프로그램 이름으로 찾기",
    refresh: "새로고침",
    systemHide: "시스템 숨기기",
    systemShow: (count: number) => `시스템 보기 (${count})`,
    scanning: "포트를 찾는 중...",
    emptySearch: "찾는 포트가 없어",
    emptyAll: "깨끗해! 치울 포트가 없어",
    devHeading: (count: number) => `개발 서버 ${count}개`,
    noDev: "띄워둔 개발 서버가 없어",
    othersFold: (count: number) => `그 밖의 프로그램 ${count}개`,
    portMeta: (pid: number, count: number) => `PID ${pid} · 포트 ${count}개`,
    publicMeta: (count: number) => ` · 외부 접속 가능 ${count}개`,
    portPublicTitle: "외부에서 접속 가능",
    portLocalTitle: "이 PC에서만 접속",
    foldMore: "접기",
    systemTag: "시스템",
    clean: "치우기",
    confirmClean: "한 번 더!",
    cleanedMsg: (name: string, ports: string) => `${name}을(를) 치웠어 (포트 ${ports})`,
    playgroundExtra: (extra: number) => ` 외 ${extra}개`,
    minimize: "최소화",
    maximize: "최대화",
    close: "닫기 (트레이로 숨김)",
    switchLang: "Switch to English",
    errGone: "이미 사라진 프로그램이야",
    errLocked: "시스템 프로세스는 치울 수 없어",
    errDenied: (name: string) => `${name}을(를) 끄지 못했어. 관리자 권한이 필요할 수 있어`,
    errStopped: "이미 꺼진 프로세스야",
  },
  en: {
    summary: (servers: number, others: number) => `${servers} dev · ${others} other`,
    searchPlaceholder: "Port number or program name",
    searchAria: "Filter by port number or program name",
    refresh: "Refresh",
    systemHide: "Hide system",
    systemShow: (count: number) => `System (${count})`,
    scanning: "Scanning ports...",
    emptySearch: "No matching ports",
    emptyAll: "All clean! No open ports",
    devHeading: (count: number) => `Dev servers (${count})`,
    noDev: "No dev servers running",
    othersFold: (count: number) => `Other programs (${count})`,
    portMeta: (pid: number, count: number) => `PID ${pid} · ${count} ${count === 1 ? "port" : "ports"}`,
    publicMeta: (count: number) => ` · ${count} exposed`,
    portPublicTitle: "Reachable from other devices",
    portLocalTitle: "Local only (this PC)",
    foldMore: "Less",
    systemTag: "System",
    clean: "Clean",
    confirmClean: "Confirm!",
    cleanedMsg: (name: string, ports: string) => `Cleaned ${name} (port ${ports})`,
    playgroundExtra: (extra: number) => ` +${extra} more`,
    minimize: "Minimize",
    maximize: "Maximize",
    close: "Close (hide to tray)",
    switchLang: "한국어로 전환",
    errGone: "Program is already gone",
    errLocked: "System processes can't be cleaned",
    errDenied: (name: string) => `Couldn't stop ${name}. Administrator privileges may be required`,
    errStopped: "Process already stopped",
  },
} as const;

export function formatStopError(lang: Lang, raw: string, name: string): string {
  const t = COPY[lang];
  switch (raw) {
    case "ERR_GONE":
      return t.errGone;
    case "ERR_LOCKED":
      return t.errLocked;
    case "ERR_DENIED":
      return t.errDenied(name);
    case "ERR_STOPPED":
      return t.errStopped;
    default:
      return raw;
  }
}
