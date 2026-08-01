'use client';

import { useState, useRef, useEffect } from 'react';

export default function HeroVideo() {
  const [hasEnded, setHasEnded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      video.play().catch(() => setHasError(true));
    }

    const handleCanPlay = () => {
      video.play().catch(() => setHasError(true));
    };

    video.addEventListener('canplay', handleCanPlay);
    return () => video.removeEventListener('canplay', handleCanPlay);
  }, []);

  const showImage = hasEnded || hasError;

  return (
    <>
      <video
        ref={videoRef}
        src="/images/projects/hero.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => setHasEnded(true)}
        onError={() => setHasError(true)}
        className="object-cover w-full h-full absolute inset-0"
        style={{ opacity: showImage ? 0 : 1, transition: 'opacity 1000ms ease-out' }}
      />
      <img
        src="/images/projects/hero.png"
        alt=""
        className="object-cover w-full h-full absolute inset-0"
        style={{ opacity: showImage ? 1 : 0, transition: 'opacity 1000ms ease-out' }}
      />
    </>
  );
}
