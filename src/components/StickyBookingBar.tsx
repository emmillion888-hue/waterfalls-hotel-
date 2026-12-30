import React, { useState, useEffect } from 'react';
import { CalendarDays } from 'lucide-react';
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
      className={`fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-[560px] transition-all duration-500 ease-out ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto scale-100'
          : 'translate-y-8 opacity-0 pointer-events-none scale-95'
      }`}
    >
      <div className="bg-white border border-gray-100 rounded-full pl-2.5 pr-2 py-2 sm:pl-5 sm:pr-2.5 sm:py-2.5 shadow-[0_12px_36px_rgba(15,23,42,0.16)] flex items-center justify-between gap-2 sm:gap-3.5 text-[#1E1E1E]">

        {/* Left: Original Logo + Red Vertical Separator + Lodge Info */}
        <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
          <div className="shrink-0 flex items-center">
            <Logo size="sm" className="h-10 min-[390px]:h-12 sm:h-14" />
          </div>

          {/* Thin Red Vertical Separator */}
          <div className="w-[1.5px] sm:w-[2px] h-9 sm:h-11 bg-[#EE0014] rounded-full shrink-0" aria-hidden="true" />

          {/* Lodge Name & Price */}
          <div className="flex flex-col justify-center min-w-0">
            <span className="text-[10.5px] min-[390px]:text-xs sm:text-[15px] font-extrabold text-[#EE0014] uppercase tracking-tight leading-tight whitespace-nowrap">
              A Lodge Zambia
            </span>
            <span className="leading-none whitespace-nowrap mt-0.5">
              <span className="text-[19px] min-[390px]:text-[22px] sm:text-[26px] font-black text-[#0F172A] tracking-tight">
                K749
              </span>
              <span className="text-[14px] min-[390px]:text-[16px] sm:text-[19px] font-medium text-[#64748B]">
                /night
              </span>
            </span>
          </div>
        </div>

        {/* Right: Grey Divider + WhatsApp Icon + Book Now Button */}
        <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
          {/* Subtle Grey Vertical Divider */}
          <div className="w-px h-9 sm:h-11 bg-[#CBD5E1] shrink-0" aria-hidden="true" />

          {/* Clean Green WhatsApp Icon */}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="text-[#22C55E] hover:text-[#16A34A] transition-colors shrink-0 flex items-center justify-center p-1 cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 sm:w-9 sm:h-9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 2.25C6.62 2.25 2.25 6.62 2.25 12C2.25 13.79 2.74 15.46 3.59 16.9L2.25 21.75L7.23 20.44C8.62 21.22 10.25 21.75 12 21.75C17.38 21.75 21.75 17.38 21.75 12C21.75 6.62 17.38 2.25 12 2.25Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.05 7.95C8.82 7.45 8.58 7.44 8.36 7.43C8.18 7.42 7.97 7.42 7.77 7.42C7.56 7.42 7.23 7.5 6.95 7.8C6.67 8.1 5.88 8.84 5.88 10.35C5.88 11.86 6.98 13.32 7.13 13.52C7.28 13.73 9.25 16.91 12.36 18.14C14.95 19.16 15.48 18.96 16.04 18.9C16.6 18.85 17.85 18.16 18.11 17.44C18.36 16.72 18.36 16.1 18.29 15.97C18.21 15.84 18.01 15.77 17.7 15.61C17.39 15.46 15.88 14.71 15.6 14.61C15.32 14.51 15.11 14.46 14.91 14.77C14.7 15.08 14.11 15.77 13.93 15.97C13.75 16.18 13.57 16.2 13.26 16.05C12.95 15.9 11.96 15.57 10.78 14.52C9.86 13.7 9.24 12.69 9.06 12.38C8.88 12.07 9.04 11.9 9.19 11.75C9.33 11.61 9.5 11.39 9.65 11.21C9.8 11.03 9.85 10.9 9.96 10.69C10.06 10.48 10.01 10.3 9.93 10.15C9.85 10 9.26 8.45 9.05 7.95Z"
                fill="currentColor"
              />
            </svg>
          </a>

          {/* Prominent Red Book Now Button */}
          <button
            type="button"
            onClick={onOpenBooking}
            className="bg-[#F20519] hover:bg-[#d80416] text-white font-bold text-xs min-[390px]:text-sm sm:text-base px-3.5 min-[390px]:px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full inline-flex items-center gap-1.5 sm:gap-2.5 transition-colors shadow-sm focus-visible:ring-2 focus-visible:ring-[#F20519] cursor-pointer shrink-0 whitespace-nowrap"
          >
            <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
            <span>Book Now</span>
          </button>
        </div>

      </div>
    </div>
  );
};



