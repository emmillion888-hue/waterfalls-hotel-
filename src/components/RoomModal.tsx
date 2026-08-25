import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Bed, Users, Maximize2, Calendar, Phone, Image as ImageIcon, Play, MessageCircle } from 'lucide-react';
import { Room } from '../types';
import { WHATSAPP_LINK, LODGE_PHONE } from '../data/lodgeData';

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
  onOpenBooking: (roomId: string) => void;
  onOpenGallery: (room: Room) => void;
  onOpenVideoTour: (room: Room) => void;
}

export const RoomModal: React.FC<RoomModalProps> = ({
  room,
  onClose,
  onOpenBooking,
  onOpenGallery,
  onOpenVideoTour
}) => {
  return (
    <AnimatePresence>
      {room && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md overflow-y-auto"
        >
          <motion.div 
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] text-[#1E1E1E]"
          >
            
            {/* Header Image banner */}
            <div className="relative h-60 sm:h-72 w-full bg-[#1E1E1E] shrink-0 overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors z-10 border border-white/20 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Gallery & Video Tour floating pill badges */}
              <div className="absolute top-4 left-4 flex items-center space-x-2 z-10">
                {room.galleryImages && room.galleryImages.length > 0 && (
                  <button
                    onClick={() => onOpenGallery(room)}
                    className="bg-white/95 hover:bg-white text-[#1E1E1E] text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-gray-100 flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#EE2B47]" />
                    <span>Photos ({room.galleryImages.length})</span>
                  </button>
                )}

                {room.videoUrl && (
                  <button
                    onClick={() => onOpenVideoTour(room)}
                    className="bg-white/95 hover:bg-white text-[#1E1E1E] text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-gray-100 flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#EE2B47] text-[#EE2B47]" />
                    <span>Video Tour</span>
                  </button>
                )}
              </div>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="bg-[#1E1E1E] text-white text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2 inline-block shadow-md border border-gray-700">
                  {room.pricePerNight} / Night
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold drop-shadow-md">{room.name}</h2>
                <p className="text-xs sm:text-sm lg:text-base text-gray-200">{room.tagline}</p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 lg:p-8 overflow-y-auto space-y-6 flex-1 bg-white">
              {/* Quick Specs */}
              <div className="grid grid-cols-3 gap-3 bg-[#FAFAFA] p-4 rounded-2xl border border-gray-200 text-center">
                <div className="flex flex-col items-center justify-center">
                  <Users className="w-5 h-5 text-[#EE2B47] mb-1" />
                  <span className="text-[10px] sm:text-xs text-[#64748B] font-medium">Capacity</span>
                  <span className="text-xs sm:text-sm lg:text-base font-bold text-[#1E1E1E]">{room.capacity}</span>
                </div>
                <div className="flex flex-col items-center justify-center border-x border-gray-200">
                  <Bed className="w-5 h-5 text-[#EE2B47] mb-1" />
                  <span className="text-[10px] sm:text-xs text-[#64748B] font-medium">Bed</span>
                  <span className="text-xs sm:text-sm lg:text-base font-bold text-[#1E1E1E]">{room.bedType}</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <Maximize2 className="w-5 h-5 text-[#EE2B47] mb-1" />
                  <span className="text-[10px] sm:text-xs text-[#64748B] font-medium">Size</span>
                  <span className="text-xs sm:text-sm lg:text-base font-bold text-[#1E1E1E]">{room.size}</span>
                </div>
              </div>

              {/* Overview */}
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-[#1E1E1E] uppercase tracking-wider mb-1.5">Overview</h3>
                <p className="text-xs sm:text-sm lg:text-base text-[#64748B] leading-relaxed">{room.description}</p>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-[#1E1E1E] uppercase tracking-wider mb-3">Room Amenities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs sm:text-sm text-[#334155]">
                      <div className="w-4 h-4 rounded-full bg-[#1E1E1E] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer / Call to action */}
            <div className="p-4 bg-[#FAFAFA] border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div>
                <span className="text-[10px] sm:text-xs text-[#64748B] block font-bold uppercase">Nightly Suite Rate</span>
                <div className="text-lg sm:text-xl lg:text-2xl font-extrabold text-[#1E1E1E]">
                  {room.pricePerNight} <span className="text-xs sm:text-sm font-normal text-[#64748B]">/ night</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <button
                  onClick={() => {
                    onClose();
                    onOpenBooking(room.id);
                  }}
                  className="flex-1 sm:flex-none bg-[#1E1E1E] hover:bg-black text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center justify-center space-x-2 transition-all shadow-md cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#EE2B47]" />
                  <span>Book This Suite</span>
                </button>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white hover:bg-gray-100 text-[#1E1E1E] border border-gray-300 transition-all shadow-sm"
                  title="Chat on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 text-[#EE2B47]" />
                </a>

                <a
                  href={`tel:${LODGE_PHONE.replace(/\s+/g, '')}`}
                  className="p-2.5 rounded-full bg-white hover:bg-gray-100 text-[#1E1E1E] border border-gray-300 transition-all shadow-sm"
                  title="Call Lodge Desk"
                >
                  <Phone className="w-4 h-4 text-[#EE2B47]" />
                </a>
              </div>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


