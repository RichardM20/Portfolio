import { useLayoutEffect, useRef } from "react";
import { useMotionValue } from "framer-motion";

export function usePortraitDock() {
  const frame = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);

  useLayoutEffect(() => {
    const origin = frame.current;
    const layer = picture.current;
    const dock = document.getElementById("portrait-dock");
    if (!origin || !layer || !dock) return;

    const mobile = window.matchMedia("(max-width: 640px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    function connect() {
      if (!mobile.matches || !origin || !layer || !dock) return;
      const photo = layer;
      const anchor = origin;
      let startX = 0, startY = 0, endX = 0, endY = 0, endScale = 1;
      let previous = -1;
      let pending = 0;

      function render() {
        pending = 0;
        const scroll = Math.max(0, window.scrollY);
        const fraction = Math.min(1, scroll / Math.max(1, startY - endY));
        if (fraction === previous) return;
        previous = fraction;
        const eased = reduce.matches ? Number(fraction === 1) : fraction * fraction * (3 - 2 * fraction);
        const x = startX + (endX - startX) * eased;
        const y = Math.max(endY, startY - scroll);
        const scale = 1 + (endScale - 1) * eased;
        photo.dataset.floating = fraction === 1 ? "docked" : "moving";
        photo.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        anchor.style.setProperty("--docked", String(eased));
        progress.set(eased);
      }

      function schedule() {
        if (!pending) pending = requestAnimationFrame(render);
      }

      const measure = () => {
        const start = origin.getBoundingClientRect();
        const end = dock.getBoundingClientRect();
        if (!start.width || !end.width) return;
        startX = start.left;
        startY = start.top + window.scrollY;
        endX = end.left;
        endY = end.top;
        endScale = end.width / start.width;
        photo.style.width = `${start.width}px`;
        previous = -1;
        cancelAnimationFrame(pending);
        render();
      };

      const observer = new ResizeObserver(measure);
      observer.observe(origin);
      observer.observe(dock);
      if (origin.parentElement) observer.observe(origin.parentElement);
      if (dock.parentElement) observer.observe(dock.parentElement);
      measure();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", measure);
      reduce.addEventListener("change", measure);
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", measure);
        reduce.removeEventListener("change", measure);
        cancelAnimationFrame(pending);
        delete photo.dataset.floating;
        photo.style.removeProperty("transform");
        photo.style.removeProperty("width");
        anchor.style.removeProperty("--docked");
        progress.set(0);
      };
    }

    let disconnect = connect();
    const switchLayout = () => {
      disconnect?.();
      disconnect = connect();
    };
    mobile.addEventListener("change", switchLayout);
    return () => {
      mobile.removeEventListener("change", switchLayout);
      disconnect?.();
    };
  }, [progress]);

  return { frame, picture, progress };
}
