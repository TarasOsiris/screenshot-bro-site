import { renderToStaticMarkup } from "react-dom/server";

import { AppleSizeTable } from "~/components/tools/SizeTable";
import { SITE_NAME, SITE_URL } from "~/config/site";
import { SIZES_VERIFIED } from "~/config/store-sizes";
import { longDate } from "~/lib/store-gallery";

const CSS = `
:root{color-scheme:light dark;--bg:#fff;--ink:#14141a;--soft:#5b5b66;--line:#e4e2dd;--link:#0356b5}
@media(prefers-color-scheme:dark){:root{--bg:#101014;--ink:#f3f3f6;--soft:#a9a9b4;--line:#2b2b33;--link:#7db8ff}}
body{margin:0;padding:12px;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
h1{margin:0 0 8px;font-size:18px}
.box{overflow-x:auto;border:1px solid var(--line);border-radius:12px}
table{width:100%;border-collapse:collapse}
th,td{padding:10px 14px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
tbody tr:last-child>*{border-bottom:0}
thead th{font-size:13px;color:var(--soft)}
td span,th span{display:block}
td{white-space:nowrap}
th span{margin-top:3px;font-size:12px;font-weight:400;color:var(--soft)}
p{margin:8px 2px 0;font-size:12px;color:var(--soft)}
a{color:var(--link)}`;

// A small page for a frame on other sites: no script, no analytics, no cookies.
// server.mjs lets other sites show the /embed/ paths in a frame.
export function loader() {
  const html = renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <title>{`App Store screenshot sizes — ${SITE_NAME}`}</title>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
      </head>
      <body>
        <h1>App Store screenshot sizes</h1>
        <div className="box" tabIndex={0} role="region" aria-label="App Store screenshot sizes">
          <AppleSizeTable platforms={["iPhone", "iPad", "Mac", "Apple Watch"]} compact />
        </div>
        <p>
          Checked on {longDate(SIZES_VERIFIED)}. Source:{" "}
          <a href={`${SITE_URL}/tools/app-store-screenshot-size-checker`} target="_blank" rel="noopener">{SITE_NAME} size checker</a>
        </p>
      </body>
    </html>,
  );
  return new Response(`<!DOCTYPE html>${html}`, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
