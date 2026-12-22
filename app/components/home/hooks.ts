import { useEffect, useRef } from "react";

// Load only the active demo near the viewport. Keep playback manual when
// the visitor requests reduced motion.
export function useActiveLoopVideo(src: string, active: boolean) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src || !active) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const syncPlayback = () => {
      video.loop = !motion.matches;
      if (!visible) {
        video.pause();
        return;
      }

      if (!video.src) video.src = src;
      if (motion.matches) {
        video.pause();
        return;
      }

      // Safari requires the muted property after hydration for inline autoplay.
      video.muted = true;
      void video.play().catch(() => {});
    };

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === "undefined") {
      visible = true;
      syncPlayback();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          syncPlayback();
        },
        { rootMargin: "300px" },
      );
      observer.observe(video);
    }
    motion.addEventListener("change", syncPlayback);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [src, active]);

  return ref;
}
