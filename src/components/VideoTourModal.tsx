import React, { useState, useEffect } from 'react';
import { X, Play } from 'lucide-react';
import { Room } from '../types';

interface VideoTourModalProps {
  room: Room | null;
  onClose: () => void;
}

export const VideoTourModal: React.FC<VideoTourModalProps> = ({ room, onClose }) => {
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
  }, [room?.id]);

  useEffect(() => {
    if (!room) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [room, onClose]);

  if (!room || !room.videoUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#1C1512] rounded-[22px] overflow-hidden border border-[#E4C767]/30 shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-3 bg-[#120D0A] border-b border-[#E4C767]/20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Play className="w-5 h-5 text-[#E4C767] fill-[#E4C767]" />
            <h3 className="text-base sm:text-lg font-bold text-[#F5EFE6]">
              {room.name} — Video Walkthrough Tour
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#241B16] hover:bg-[#A8563C] text-[#F5EFE6] transition-colors focus-visible:ring-2 focus-visible:ring-[#E4C767] cursor-pointer"
            aria-label="Close Video"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          {!videoError ? (
            <video
              key={room.videoUrl}
              src={room.videoUrl}
              controls
              autoPlay
              playsInline
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover"
              poster={room.image}
            >
              <source src={room.videoUrl} type="video/mp4" />
              Your browser does not support HTML5 video player.
            </video>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <img src={room.image} alt={room.name} className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white bg-black/40">
                <p className="text-sm font-bold">Video tour is temporarily unavailable.</p>
                <p className="text-xs text-gray-300 mt-1">Please explore the Photo Gallery for suite visuals.</p>
              </div>
            </div>
          )}
        </div>

        {/* Video details footer */}
        <div className="p-4 bg-[#120D0A] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B8AC9C]">
          <p>{room.tagline}</p>
          <span className="text-[#E4C767] font-bold">{room.size} | {room.bedType}</span>
        </div>
      </div>
    </div>
  );
};

