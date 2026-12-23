import { invoke } from "@tauri-apps/api/core";
import type { Lang } from "./i18n";

export interface Port {
  port: number;
  /** Reachable from other devices, not only from this PC. */
  public: boolean;
}

/** One running program and every port it has open. Cleaning it closes all of them. */
export interface Program {
  pid: number;
  name: string;
  path: string;
  /** System process: shown but can't be cleaned. */
  locked: boolean;
  /** Looks like a server the user started, not an app's internal port. */
  dev: boolean;
  /** Sorted by port number, never empty. */
  ports: Port[];
}

/** Programs with open ports, ordered by their lowest port. */
export const listPrograms = () => invoke<Program[]>("list_programs");

/** Stops the program, which closes all of its ports. */
export const cleanProgram = (pid: number) => invoke<void>("clean_program", { pid });

/** Updates native tray menu labels to match the selected UI language. */
export const setLocale = (lang: Lang) => invoke<void>("set_locale", { lang });
