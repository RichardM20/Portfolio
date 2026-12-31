import { useRef, useState } from "react";
import { flushSync } from "react-dom";

const transitionName = "case-expansion";

export function useCaseExpansion() {
  const deck = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);

  function change(from: number | null, to: number | null) {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || !document.startViewTransition) {
      setActive(to);
      return;
    }
    const card =
      deck.current?.children[to ?? from ?? 0]?.querySelector<HTMLElement>(
        ".case-card",
      );
    const opening = to !== null;
    if (!opening)
      card?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "instant",
      });
    if (opening)
      card?.style.setProperty("view-transition-name", transitionName);
    const transition = document.startViewTransition(() => {
      if (opening) card?.style.removeProperty("view-transition-name");
      flushSync(() => setActive(to));
      if (!opening)
        card?.style.setProperty("view-transition-name", transitionName);
    });
    transition.ready.catch(() => undefined);
    transition.finished.finally(() =>
      card?.style.removeProperty("view-transition-name"),
    );
  }

  return {
    deck,
    active,
    navigate: setActive,
    open: (index: number) => change(null, index),
    close: () => change(active, null),
  };
}
