import { useCallback, useEffect, useState } from "react";
import { listPrograms, type Program } from "./api";

const REFRESH_MS = 3000;

/** Keeps the program list fresh. `programs` is null until the first answer arrives. */
export function usePrograms(onError: (message: string) => void) {
  const [programs, setPrograms] = useState<Program[] | null>(null);

  const refresh = useCallback(async () => {
    try {
      setPrograms(await listPrograms());
    } catch (e) {
      onError(String(e));
    }
  }, [onError]);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  return { programs, refresh };
}
