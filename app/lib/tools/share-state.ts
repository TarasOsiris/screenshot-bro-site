// Share links keep the whole state after "#", so it never reaches a server.
// The boot script in root.tsx takes the fragment out of the URL before any
// analytics code runs, so analytics cannot read the text that a visitor typed.
// The state is then in window.__shared, and in sessionStorage for a reload.

export const SHARE_PREFIX = "#s=";
const storageKey = (path: string) => `share:${path}`;

type Shared = { path: string; text: string };
declare global {
  interface Window {
    __shared?: Shared;
  }
}

// Runs inline in <head>, before the analytics tag. Plain ES5 on purpose. The
// "popstate" listener is for a second share link opened on the same page: it is
// the first listener, so the fragment is gone before the others run.
export const SHARE_BOOT_SCRIPT = `(function(){function take(){if(location.hash.indexOf("${SHARE_PREFIX}")!==0)return;var p=location.pathname,t=location.hash.slice(${SHARE_PREFIX.length});window.__shared={path:p,text:t};history.replaceState(history.state,"",p+location.search);try{sessionStorage.setItem("share:"+p,t)}catch(e){}}take();addEventListener("popstate",take)})()`;

export function encodeState(state: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(state));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeState(text: string): unknown {
  const binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0))));
}

export function readSharedState(): Record<string, unknown> | null {
  try {
    const { pathname } = window.location;
    const shared = window.__shared;
    const text = shared?.path === pathname ? shared.text : window.sessionStorage.getItem(storageKey(pathname));
    if (!text) return null;
    const value = decodeState(text);
    return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

// Keeps a state for a reload of this page. It is not in the URL.
export function keepState(state: unknown) {
  const path = window.location.pathname;
  const text = encodeState(state);
  window.__shared = { path, text };
  try {
    window.sessionStorage.setItem(storageKey(path), text);
  } catch {
    // Storage is blocked: a reload opens the empty page.
  }
}

export function shareUrl(state: unknown): string {
  return `${window.location.origin}${window.location.pathname}${SHARE_PREFIX}${encodeState(state)}`;
}

// Shared links are input from strangers: read each field through these.
export const asText = (value: unknown, fallback: string, max: number) =>
  typeof value === "string" ? value.slice(0, max) : fallback;
export const asNumber = (value: unknown, fallback: number, min: number, max: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
export const asOption = <T extends string>(value: unknown, options: readonly T[], fallback: T): T =>
  options.includes(value as T) ? (value as T) : fallback;
export const asColor = (value: unknown, fallback: string) =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
