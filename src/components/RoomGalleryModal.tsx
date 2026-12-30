import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { Room } from '../types';

interface RoomGalleryModalProps {
  room: Room | null;
  onClose: () => void;
}

export const RoomGalleryModal: React.FC<RoomGalleryModalProps> = ({ room, onClose }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const images = room
    ? (room.galleryImages && room.galleryImages.length > 0 ? room.galleryImages : [room.image])
    : [];

  useEffect(() => {
    setActiveIdx(0);
  }, [room?.id]);

  useEffect(() => {
    if (!room) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveIdx((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [room, images.length, onClose]);

  if (!room) return null;

  const safeIdx = Math.min(activeIdx, Math.max(0, images.length - 1));

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#1C1512] rounded-[22px] overflow-hidden border border-[#E4C767]/30 shadow-2xl flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#120D0A] border-b border-[#E4C767]/20 flex items-center justify-between z-10">
          <div className="flex items-center space-x-2">
            <ImageIcon className="w-5 h-5 text-[#E4C767]" />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#F5EFE6]">{room.name} — Photo Gallery</h3>
              <p className="text-xs text-[#B8AC9C]">Image {safeIdx + 1} of {images.length}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#241B16] hover:bg-[#A8563C] text-[#F5EFE6] transition-colors focus-visible:ring-2 focus-visible:ring-[#E4C767] focus-visible:outline-none cursor-pointer"
            aria-label="Close Gallery"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Viewing Stage */}
        <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] sm:min-h-[480px] overflow-hidden">
          <img
            src={images[safeIdx]}
            alt={`${room.name} gallery photo ${safeIdx + 1}`}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80';
            }}
            className="max-h-[68vh] w-auto max-w-full object-contain transition-all duration-300"
          />

          {/* Navigation Controls */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#1C1512]/80 hover:bg-[#E4C767] hover:text-[#120D0A] text-[#F5EFE6] p-3 rounded-full transition-all border border-[#E4C767]/30 shadow-lg focus-visible:ring-2 focus-visible:ring-[#E4C767]"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#1C1512]/80 hover:bg-[#E4C767] hover:text-[#120D0A] text-[#F5EFE6] p-3 rounded-full transition-all border border-[#E4C767]/30 shadow-lg focus-visible:ring-2 focus-visible:ring-[#E4C767]"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Strip */}
        <div className="p-3 bg-[#120D0A] border-t border-[#E4C767]/20 flex items-center justify-center space-x-2 sm:space-x-3 overflow-x-auto no-scrollbar">
          {images.map((imgUrl, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`relative rounded-lg overflow-hidden w-16 sm:w-20 h-12 sm:h-14 border-2 shrink-0 transition-all focus-visible:ring-2 focus-visible:ring-[#E4C767] ${
                activeIdx === idx
                  ? 'border-[#E4C767] scale-105 shadow-md'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={imgUrl}
                alt={`${room.name} thumbnail ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
