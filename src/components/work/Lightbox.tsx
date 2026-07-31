'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  images: string[];
  initialIndex: number;
  onClose: () => void;
}

export default function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);

  const goPrev = () => setIndex((index - 1 + images.length) % images.length);
  const goNext = () => setIndex((index + 1) % images.length);

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center lightbox" onClick={onClose}>
      <div className="relative max-w-[95vw] max-h-[95vh]" onClick={e => e.stopPropagation()}>
        <img 
          src={images[index]} 
          alt="" 
          className="max-h-[92vh] object-contain" 
        />

        {/* Controls */}
        <button onClick={onClose} className="absolute top-6 right-6 text-white/70 hover:text-white">
          <X size={28} />
        </button>

        {images.length > 1 && (
          <>
            <button onClick={goPrev} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
              <ChevronLeft size={36} />
            </button>
            <button onClick={goNext} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
              <ChevronRight size={36} />
            </button>
          </>
        )}

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[3px] text-white/60">
          {index + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}
