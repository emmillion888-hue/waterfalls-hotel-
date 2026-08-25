import React, { useState, useEffect } from 'react';
import { Calendar, ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../data/lodgeData';
import { Logo } from './Logo';

interface StickyBookingBarProps {
  onOpenBooking: () => void;
}

export const StickyBookingBar: React.FC<StickyBookingBarProps> = ({ onOpenBooking }) => {
  const [visible, setVisible] = useState(false);
  const [hasElapsed10s, setHasElapsed10s] = useState(false);

  // 10-second timer before enabling the bottom bar
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasElapsed10s(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  // Scroll listener that only shows bar if 10 seconds have elapsed AND user scrolled past hero
  useEffect(() => {
    const handleScroll = () => {
      if (hasElapsed10s && window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    handleScroll(); // Check initial state when timer triggers
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasElapsed10s]);

  return (
    <div
      className={`fixed bottom-2 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-lg transition-all duration-500 ease-out ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto scale-100'
          : 'translate-y-8 opacity-0 pointer-events-none scale-95'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border border-gray-200/90 rounded-full p-1 sm:p-2 px-2 sm:px-4 shadow-[0_10px_30px_rgba(0,0,0,0.2)] flex items-center justify-between gap-1 sm:gap-3 text-[#1E1E1E]">
        
        {/* Left Section: Logo & Nightly Rate */}
        <div className="flex items-center space-x-1 sm:space-x-2 shrink-0 min-w-0">
          <div className="shrink-0 max-h-6 sm:max-h-8 flex items-center">
            <Logo size="sm" iconOnly className="h-6 sm:h-7 w-auto object-contain" />
          </div>
          
          <div className="flex flex-col justify-center border-l border-gray-200 pl-1 sm:pl-2.5 min-w-0">
            <span className="text-[8px] sm:text-[10px] font-extrabold text-[#EE2B47] uppercase tracking-wider leading-none truncate block">
              Mass View Lodge
            </span>
            <span className="text-[9px] sm:text-xs text-[#1E1E1E] font-black leading-tight whitespace-nowrap">
              Contact for Rates
            </span>
          </div>
        </div>

        {/* Right Section: Action Buttons (WhatsApp Message & Book Now) */}
        <div className="flex items-center space-x-1 sm:space-x-2 shrink-0">
          {/* Message Button */}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 sm:p-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-[#128C7E] border border-emerald-200/80 transition-all shrink-0 flex items-center justify-center cursor-pointer shadow-xs"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-emerald-50 text-[#128C7E]" />
          </a>

          {/* Booking Button */}
          <button
            onClick={onOpenBooking}
            className="bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-[9px] sm:text-xs px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full inline-flex items-center space-x-1 sm:space-x-1.5 transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-[#EE2B47] cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Book Now</span>
            <ArrowRight className="w-3 h-3 hidden sm:inline" />
          </button>
        </div>

      </div>
    </div>
  );
};



