import React from 'react';
import { Search, MapPin, SlidersHorizontal, ShieldCheck } from 'lucide-react';

export const HeroTypography: React.FC = () => {
  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 sm:py-12 lg:py-16 text-center flex flex-col items-center justify-center my-auto">
      {/* Category badge */}
      <div className="inline-flex items-center space-x-2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-md border border-gray-100 text-xs lg:text-sm font-bold text-[#1E1E1E] mb-5">
        <ShieldCheck className="w-4 h-4 text-[#EE2B47]" />
        <span>Mass Media Area • Lusaka, Zambia</span>
      </div>

      {/* Main Hero Headline */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] drop-shadow-md">
        Mass View Lodge & Conference Center
      </h1>
      
      <p className="mt-4 text-sm sm:text-base lg:text-xl xl:text-2xl text-white/95 max-w-3xl font-medium drop-shadow-sm leading-relaxed">
        Comfortable accommodation, modern conference & meeting facilities, and event venues situated on Thabo Mbeki Road in Lusaka's Mass Media Area.
      </p>

      {/* Hero Search & Filter Pill Bar */}
      <div className="mt-8 w-full max-w-3xl bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-2.5 shadow-xl border border-gray-100 flex flex-col sm:flex-row items-center gap-2">
        <div className="flex items-center space-x-2 px-4 py-2.5 text-xs lg:text-sm text-[#64748B] w-full sm:w-auto border-b sm:border-b-0 sm:border-r border-gray-200">
          <MapPin className="w-4 h-4 text-[#EE2B47] shrink-0" />
          <span className="font-bold text-[#1E1E1E] whitespace-nowrap">Lusaka, Zambia</span>
        </div>

        <div className="flex-1 flex items-center space-x-2 px-3 py-2 w-full">
          <Search className="w-4 h-4 text-[#94A3B8] shrink-0" />
          <input
            type="text"
            placeholder="Search rooms, amenities, or stay packages..."
            className="w-full bg-transparent text-xs sm:text-sm lg:text-base text-[#1E1E1E] placeholder-[#94A3B8] focus:outline-none font-medium cursor-pointer"
            readOnly
            onClick={() => {
              const el = document.getElementById('room-selector');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>

        <button
          onClick={() => {
            const el = document.getElementById('room-selector');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-[#1E1E1E] hover:bg-black text-white px-6 py-3 rounded-full font-bold text-xs lg:text-sm flex items-center justify-center space-x-2 w-full sm:w-auto shadow-md transition-all shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#EE2B47]" />
          <span>Explore Rooms</span>
        </button>
      </div>
    </div>
  );
};


