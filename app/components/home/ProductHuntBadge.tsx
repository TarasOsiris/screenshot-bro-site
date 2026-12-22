import { useState } from "react";

// The Product Hunt "featured" badge, in the light or dark variant to match the
// theme. Keep the link if the remote image fails.
const PH_URL =
  "https://www.producthunt.com/products/screenshotbro-mac-app?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-screenshotbro-mac-app";
const BADGE = (theme: "neutral" | "dark") =>
  `https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1106959&theme=${theme}&t=1775116842049`;

export function ProductHuntBadge({
  alt,
  lazy = false,
  className = "",
}: {
  alt: string;
  lazy?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <a className="text-sm underline" href={PH_URL} target="_blank" rel="noopener noreferrer">Product Hunt ↗</a>;
  }
  const imgClass = `opacity-80 hover:opacity-100 transition-opacity ${className}`.trim();
  return (
    <a href={PH_URL} target="_blank" rel="noopener noreferrer" className="inline-block">
      <img
        src={BADGE("neutral")}
        alt={alt}
        onError={() => setFailed(true)}
        width="200"
        height="43"
        loading={lazy ? "lazy" : undefined}
        className={`theme-light-only ${imgClass}`}
      />
      <img
        src={BADGE("dark")}
        alt={alt}
        onError={() => setFailed(true)}
        width="200"
        height="43"
        loading={lazy ? "lazy" : undefined}
        className={`theme-dark-only ${imgClass}`}
      />
    </a>
  );
}
