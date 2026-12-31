import { useCallback, useState, type ComponentPropsWithoutRef } from "react";

interface LoadingImageProps extends ComponentPropsWithoutRef<"img"> {
  onReady?: (image: HTMLImageElement) => void;
}

export function LoadingImage({
  onReady,
  onError,
  ...props
}: LoadingImageProps) {
  const [loading, setLoading] = useState(true);

  const settle = useCallback(
    (image: HTMLImageElement) => {
      setLoading(false);
      onReady?.(image);
    },
    [onReady],
  );

  const attach = useCallback(
    (image: HTMLImageElement | null) => {
      if (image?.complete && image.naturalWidth) settle(image);
    },
    [settle],
  );

  return (
    <>
      {loading && <span className="skeleton" aria-hidden="true" />}
      <img
        {...props}
        ref={attach}
        className="loading-image"
        data-loading={loading || undefined}
        decoding="async"
        onLoad={(event) => settle(event.currentTarget)}
        onError={(event) => {
          setLoading(false);
          onError?.(event);
        }}
      />
    </>
  );
}
