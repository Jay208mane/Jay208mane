import { useState, type ReactNode } from 'react';

interface ExternalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}

export function ExternalImage({
  src,
  alt,
  className = '',
  fallback,
}: ExternalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
