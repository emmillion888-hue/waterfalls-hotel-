import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_LINK, LODGE_PHONE, WHATSAPP_PHONE } from '../data/lodgeData';

export const FloatingConcierge: React.FC = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {showButton && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 sm:bottom-20 right-3 sm:right-6 z-50 flex flex-col items-center space-y-2.5"
        >
          {/* Quick WhatsApp Pulse Button */}
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            title="Instant WhatsApp Concierge"
            className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:shadow-2xl border-2 border-white/80 cursor-pointer relative group"
          >
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-300 rounded-full animate-ping" />
            <MessageCircle className="w-6 h-6 fill-white stroke-none" />
            
            {/* Tooltip on hover */}
            <span className="absolute right-14 bg-[#1E1E1E] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg border border-white/10 pointer-events-none">
              Chat on WhatsApp ({WHATSAPP_PHONE})
            </span>
          </motion.a>

          {/* Scroll to Top */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            title="Scroll to Top"
            className="w-10 h-10 rounded-full bg-[#18181B] text-white hover:bg-black flex items-center justify-center shadow-lg border border-white/20 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-[#EE2B47]" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
