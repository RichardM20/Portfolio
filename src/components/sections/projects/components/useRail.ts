import { useEffect, useState } from "react";

export function useRail() {
  const [rail, setRail] = useState<HTMLElement | null>(null);
  const [edges, setEdges] = useState({ previous: false, next: false });

  useEffect(() => {
    if (!rail) return;
    const measure = () => {
      const previous = rail.scrollLeft > 8;
      const next = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 8;
      setEdges(current => current.previous === previous && current.next === next ? current : { previous, next });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    rail.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", measure);
      setEdges({ previous: false, next: false });
    };
  }, [rail]);

  const scroll = (direction: 1 | -1) => {
    if (!rail) return;
    const step = rail.firstElementChild?.clientWidth || rail.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  };

  return { setRail, edges, scroll };
}
