import { useEffect, useRef } from "react";

// Frees the object URLs of the visitor's pictures: each one when the page stops
// using it, and all of them when the page closes.
export function useObjectUrls(urls: readonly (string | null | undefined)[]) {
  const live = useRef<readonly string[]>([]);
  useEffect(() => {
    const next = urls.filter((url): url is string => !!url?.startsWith("blob:"));
    live.current.filter((url) => !next.includes(url)).forEach((url) => URL.revokeObjectURL(url));
    live.current = next;
  });
  useEffect(
    () => () => {
      live.current.forEach((url) => URL.revokeObjectURL(url));
      live.current = [];
    },
    [],
  );
}
