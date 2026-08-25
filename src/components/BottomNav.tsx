import React from 'react';
import { RoomTab } from '../types';
import { Logo } from './Logo';

interface BottomNavProps {
  activeRoom: RoomTab;
  onSelectRoom: (room: RoomTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeRoom, onSelectRoom }) => {
  return (
    <div className="relative z-30 w-full flex flex-col md:flex-row items-center justify-between gap-3 px-3 sm:px-6 md:px-8 pb-4 sm:pb-6 pt-2 max-w-full overflow-hidden" id="room-selector">
      {/* Left Room Suite Navigation Pill */}
      <div className="w-full md:w-auto max-w-full overflow-x-auto no-scrollbar py-1">
        <div className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-full p-1.5 flex items-center space-x-1 sm:space-x-2 shadow-md mx-auto md:mx-0 w-max min-h-[46px]">
          <button
            onClick={() => onSelectRoom('deluxe')}
            className="min-h-[36px] px-5 sm:px-6 rounded-full text-xs sm:text-sm font-extrabold bg-[#1E1E1E] text-white shadow-sm transition-all flex items-center justify-center space-x-2 whitespace-nowrap cursor-pointer"
          >
            <span>Accommodation & Conferences</span>
            <span className="text-[#EE2B47]">•</span>
            <span className="text-gray-300 font-medium">Contact for Rates & Availability</span>
          </button>
        </div>
      </div>

      {/* Right Brand Logo */}
      <div className="flex items-center space-x-2.5 sm:space-x-3 text-white cursor-pointer bg-white px-3 py-1 rounded-full border border-gray-200 shadow-md hover:border-[#EE2B47] transition-all">
        <Logo size="sm" />
      </div>
    </div>
  );
};

