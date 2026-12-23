import { useEffect, useRef, useState } from "react";

/**
 * Two-step confirm for a dangerous button: the first press arms it,
 * a second press on the same item within `ms` confirms.
 */
export function useConfirm<T>(ms: number) {
  const [armed, setArmed] = useState<T | null>(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  /** Returns true when this press is the confirming one. */
  function confirm(id: T): boolean {
    clearTimeout(timer.current);
    if (armed === id) {
      setArmed(null);
      return true;
    }
    setArmed(id);
    timer.current = window.setTimeout(() => setArmed(null), ms);
    return false;
  }

  return { armed, confirm };
}
