import React, { useRef, useEffect, useState } from 'react';

interface VideoBackgroundProps {
  overlayOpacity?: number;
  isFixed?: boolean;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  overlayOpacity = 0.35,
  isFixed = true,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const handleUserInteraction = () => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
      window.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('scroll', handleUserInteraction);
    };

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        window.addEventListener('click', handleUserInteraction);
        window.addEventListener('touchstart', handleUserInteraction);
        window.addEventListener('scroll', handleUserInteraction, { passive: true });
      });
    }

    return () => {
      window.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('scroll', handleUserInteraction);
    };
  }, []);

  const positionClass = isFixed ? 'fixed inset-0 z-0' : 'absolute inset-0 z-0';

  return (
    <div className={`${positionClass} w-full h-full overflow-hidden pointer-events-none bg-[#0F0E0D]`}>
      {/* Background Poster Image in case video is unsupported or slow */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')`
        }}
      />

      {/* Video element using clean <source> children with uploaded video as top priority */}
      {!hasError && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover relative z-0 opacity-95 transition-opacity duration-700"
        >
          <source src="https://res.cloudinary.com/ewsuif8l/video/upload/f_auto,q_auto/InShot_20260730_100104982_bnxlkw.mp4" type="video/mp4" />
        </video>
      )}

      {/* Balanced semi-transparent overlay for contrast */}
      <div
        className="absolute inset-0 bg-black/40 pointer-events-none z-10 transition-opacity duration-300"
        style={{ opacity: overlayOpacity }}
      />

      {/* Top and bottom subtle gradient vignettes for header/footer legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70 pointer-events-none z-10" />
    </div>
  );
};



