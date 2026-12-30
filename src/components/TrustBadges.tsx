import React from 'react';
import { ShieldCheck, CalendarCheck, Clock, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface TrustBadgesProps {
  lang: Language;
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({ lang }) => {
  const badges = [
    {
      icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#EE2B47] stroke-[2]" />,
      title: lang === 'ny' ? 'Malo Wotsimikizika' : '100% Verified',
      subtitle: 'Olanimas Quarters'
    },
    {
      icon: <CalendarCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#EE2B47] stroke-[2]" />,
      title: lang === 'ny' ? 'Kusunga Tsopano' : 'Instant Reservation',
      subtitle: lang === 'ny' ? 'Chitsimikizo cha nthawi yomweyo' : 'Instant receipt confirmation'
    },
    {
      icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#EE2B47] stroke-[2]" />,
      title: lang === 'ny' ? 'Kuyankha mwa Mphindi 15' : '15-Min Fast Response',
      subtitle: lang === 'ny' ? 'Woyang’anira alipo' : 'Host on call'
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#EE2B47] stroke-[2]" />,
      title: lang === 'ny' ? 'Kufuta Kwaulere' : 'Free Cancellation',
      subtitle: lang === 'ny'
        ? 'Kubweza ndalama zonse mpaka nthawi yoyenera yofuta.'
        : 'Full refund up to the applicable cancellation deadline.'
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {badges.map((b, idx) => (
          <div
            key={idx}
            className="bg-white rounded-[20px] p-3 sm:p-5 flex items-start gap-2.5 sm:gap-4 shadow-[0_6px_18px_rgba(15,23,42,0.08)] h-full"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] bg-[#161618] flex items-center justify-center shrink-0">
              {b.icon}
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-[13px] sm:text-base font-extrabold text-[#111827] leading-snug break-words">
                {b.title}
              </h4>
              <p className="text-[11px] sm:text-sm text-[#64748B] leading-snug mt-1 break-words">
                {b.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


