import { useState } from "react";
import { Code2 } from "lucide-react";

export function ProjectImage({ src, alt }: { src?: string; alt: string }) {
  const [portrait, setPortrait] = useState(false);
  if (!src) return <Code2 size={48} aria-hidden="true" />;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      data-portrait={portrait || undefined}
      onLoad={({ currentTarget }) =>
        setPortrait(currentTarget.naturalHeight > currentTarget.naturalWidth)
      }
    />
  );
}
