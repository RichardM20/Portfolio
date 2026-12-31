import { useCallback, useState } from "react";
import { Code2 } from "lucide-react";
import { LoadingImage } from "@/components/common/LoadingImage";

export function ProjectImage({ src, alt }: { src?: string; alt: string }) {
  const [portrait, setPortrait] = useState(false);
  const [failed, setFailed] = useState(false);
  const measure = useCallback((image: HTMLImageElement) => {
    setPortrait(image.naturalHeight > image.naturalWidth);
  }, []);

  if (!src || failed) return <Code2 size={48} aria-hidden="true" />;
  return (
    <LoadingImage
      src={src}
      alt={alt}
      loading="lazy"
      data-portrait={portrait || undefined}
      onReady={measure}
      onError={() => setFailed(true)}
    />
  );
}
