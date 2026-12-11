import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle = 'Cup eBong Cafe',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#2C3328] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#20251D] p-6 text-center text-[#E9E1D0]"
        >
          <Coffee className="h-6 w-6 text-[#A66D42]" aria-hidden="true" />
          <span className="font-editorial text-xl tracking-wide">{fallbackTitle}</span>
        </div>
      )}
    </div>
  );
}
