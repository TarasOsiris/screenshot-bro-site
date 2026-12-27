import { useEffect, useRef } from "react";

import { readSharedState } from "~/lib/tools/share-state";

// Gives a page the state from its share link, once, after hydration.
export function useSharedState(apply: (state: Record<string, unknown>) => void) {
  const latest = useRef(apply);
  latest.current = apply;
  useEffect(() => {
    const read = () => {
      const state = readSharedState();
      if (state) latest.current(state);
    };
    read();
    // A second share link opened on the same page changes only the fragment.
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
}
