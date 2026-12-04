import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAF4FA] text-[#17476D] p-8 text-center ${className}`}
      >
        <Wrench className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-sm font-medium max-w-xs opacity-80">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        fetchPriority={fetchPriority}
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
