import { useEffect } from "react";
import { useLocation } from "react-router";

const FOCUSABLE = "a[href], button, input, select, textarea, summary, [tabindex]";

/**
 * Lets the keyboard scroll wide tables and code. Chrome and Firefox put a box that scrolls in the Tab order,
 * but Safari does not. A box that fits, or that has a link or a button in it, stays out of the Tab order.
 */
export function useKeyboardScroll(selector: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    const update = () => {
      for (const box of document.querySelectorAll<HTMLElement>(selector)) {
        const ours = box.dataset.keyboardScroll !== undefined;
        const scrolls =
          (box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1) &&
          /auto|scroll/.test(getComputedStyle(box).overflowX);
        if (scrolls && !ours && !box.hasAttribute("tabindex") && !box.querySelector(FOCUSABLE)) {
          box.tabIndex = 0;
          box.dataset.keyboardScroll = "";
        } else if (!scrolls && ours) {
          box.removeAttribute("tabindex");
          delete box.dataset.keyboardScroll;
        }
      }
    };
    // It also runs once when it starts to observe.
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [pathname, selector]);
}
