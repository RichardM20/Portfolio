import { useEffect, useRef } from "react";

export function useCvLink(value: string | undefined, backup: string) {
  const ref = useRef<HTMLAnchorElement>(null);
  const source = value?.trim();
  const href = source && /^https?:\/\//i.test(source) ? source : backup;

  useEffect(() => {
    const anchor = ref.current;
    if (!anchor || !source || source === href) return;
    const encoded = source.replace(/^data:application\/pdf;base64,/i, "");
    if (!encoded.startsWith("JVBER")) return;
    try {
      const bytes = Uint8Array.from(atob(encoded), (char) =>
        char.charCodeAt(0),
      );
      const url = URL.createObjectURL(
        new Blob([bytes], { type: "application/pdf" }),
      );
      anchor.href = url;
      return () => {
        if (anchor.href === url) anchor.href = href;
        URL.revokeObjectURL(url);
      };
    } catch {
      return;
    }
  }, [source, href]);

  return { ref, href };
}
