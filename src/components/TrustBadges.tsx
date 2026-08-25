import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, CheckCircle2, Clock, CalendarCheck } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/lodgeData';

interface TrustBadgesProps {
  lang: Language;
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const badges = [
    {
      icon: <ShieldCheck className="w-5 h-5 lg:w-6 lg:h-6 text-[#EE2B47]" />,
      title: t.verifiedProperty,
      subtitle: 'Thabo Mbeki Rd, Mass Media'
    },
    {
      icon: <CalendarCheck className="w-5 h-5 lg:w-6 lg:h-6 text-[#EE2B47]" />,
      title: t.guaranteedBooking,
      subtitle: 'Instant receipt & dates reserved'
    },
    {
      icon: <Clock className="w-5 h-5 lg:w-6 lg:h-6 text-[#EE2B47]" />,
      title: t.fastResponse,
      subtitle: 'Host on call & WhatsApp 24/7'
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 lg:w-6 lg:h-6 text-[#EE2B47]" />,
      title: t.freeCancellation,
      subtitle: 'Full refund up to 24 hours prior'
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-6 lg:my-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {badges.map((b, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-2xl p-3.5 sm:p-4 lg:p-5 flex items-start space-x-3 sm:space-x-4 shadow-md"
          >
            <div className="p-2.5 lg:p-3 rounded-xl bg-[#1E1E1E] shrink-0">
              {b.icon}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs sm:text-sm lg:text-base font-bold text-[#1E1E1E] truncate">{b.title}</h4>
              <p className="text-[11px] sm:text-xs lg:text-sm text-[#64748B] mt-0.5 line-clamp-1">{b.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};


