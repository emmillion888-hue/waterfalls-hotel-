import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Eye } from 'lucide-react';
import { Room } from '../types';

interface RecentlyViewedProps {
  rooms: Room[];
  onSelectRoom: (room: Room) => void;
}

export const RecentlyViewed: React.FC<RecentlyViewedProps> = ({ rooms, onSelectRoom }) => {
  if (!rooms || rooms.length === 0) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-md"
      >
        <div className="flex items-center space-x-2 text-xs lg:text-sm font-bold text-[#1E1E1E] uppercase tracking-wider mb-3">
          <Clock className="w-4 h-4 lg:w-5 lg:h-5 text-[#EE2B47]" />
          <span>Recently Viewed Suites</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-4">
          <AnimatePresence>
            {rooms.map((room) => (
              <motion.div
                key={room.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectRoom(room)}
                className="bg-[#F8FAFC] rounded-xl p-2.5 lg:p-3 border border-gray-200/80 flex items-center space-x-3 cursor-pointer hover:border-[#1E1E1E] transition-all group shadow-sm"
              >
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="w-14 h-14 lg:w-16 lg:h-16 rounded-lg object-cover shrink-0"
                />
                <div className="overflow-hidden flex-1">
                  <h4 className="text-xs lg:text-sm font-bold text-[#1E1E1E] truncate group-hover:text-[#EE2B47] transition-colors">
                    {room.name}
                  </h4>
                  <p className="text-[11px] lg:text-xs text-[#64748B]">{room.size} • {room.capacity}</p>
                  <span className="text-xs lg:text-sm font-black text-[#1E1E1E]">{room.pricePerNight} <span className="text-[10px] lg:text-xs text-[#64748B]">/night</span></span>
                </div>
                <div className="p-2 lg:p-2.5 rounded-full bg-[#1E1E1E] text-white group-hover:bg-black transition-colors">
                  <Eye className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#EE2B47]" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};


