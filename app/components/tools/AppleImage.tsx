import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

// A picture from Apple's image server. Listings change, so an old path can stop
// to work: the picture then disappears instead of a broken image icon.
export function AppleImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  // The address that failed. A new picture in the same place gets its own try.
  const [failed, setFailed] = useState<string | null>(null);
  const ref = useRef<HTMLImageElement>(null);
  // An image from the server's HTML can fail before React adds onError.
  useEffect(() => {
    const image = ref.current;
    if (image?.complete && image.naturalWidth === 0 && props.src) setFailed(props.src);
  }, [props.src]);
  if (failed !== null && failed === props.src) return null;
  return <img loading="lazy" decoding="async" {...props} ref={ref} onError={() => setFailed(props.src ?? null)} />;
}
