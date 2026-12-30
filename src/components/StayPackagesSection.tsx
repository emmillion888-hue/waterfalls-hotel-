import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Tag, CheckCircle2 } from 'lucide-react';
import { STAY_RATES_DATA } from '../data/lodgeData';

interface StayPackagesSectionProps {
  onSelectRoomBooking: (roomId: string) => void;
}

export const StayPackagesSection: React.FC<StayPackagesSectionProps> = ({ onSelectRoomBooking }) => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-6 sm:my-10" id="stay-packages">
      <motion.div 
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-3xl p-6 sm:p-10 shadow-xl"
      >
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
          <div className="inline-flex items-center space-x-2 text-xs lg:text-sm font-bold text-[#1E1E1E] uppercase tracking-wider bg-[#F1F5F9] px-4 py-1.5 rounded-full border border-gray-200 mb-3">
            <Tag className="w-4 h-4 lg:w-5 lg:h-5 text-[#EE2B47]" />
            <span>Tiered Extended Stay Rates</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E1E1E] tracking-tight">
            Stay Longer & Save
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-[#64748B] mt-2.5 font-medium leading-relaxed">
            Transparent rate comparison across all room types. Enjoy preferred rates for nightly, weekly, and monthly stays at A Lodge Zambia.
          </p>
        </div>

        {/* Desktop Table View (sm and up) */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 shadow-xs bg-[#FAFAFA] mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#1E1E1E] text-white text-xs lg:text-sm uppercase tracking-wider font-bold">
                <th className="py-4.5 px-6 lg:px-8">Room Type</th>
                <th className="py-4.5 px-4 lg:px-6 text-center">Nightly Rate</th>
                <th className="py-4.5 px-4 lg:px-6 text-center">Weekly Rate</th>
                <th className="py-4.5 px-4 lg:px-6 text-center">Monthly Rate</th>
                <th className="py-4.5 px-6 lg:px-8 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/80 text-xs lg:text-sm text-[#1E1E1E]">
              {STAY_RATES_DATA.map((rate, idx) => (
                <motion.tr 
                  key={rate.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`hover:bg-white transition-colors ${
                    rate.popular ? 'bg-rose-50/40' : ''
                  }`}
                >
                  <td className="py-5 lg:py-6 px-6 lg:px-8">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-sm lg:text-base text-[#1E1E1E]">{rate.roomName}</span>
                      {rate.popular && (
                        <span className="bg-[#EE2B47] text-white text-[10px] lg:text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] lg:text-xs text-[#64748B] mt-0.5">{rate.tagline}</p>
                  </td>

                  <td className="py-5 lg:py-6 px-4 lg:px-6 text-center">
                    <span className="font-bold text-sm lg:text-base text-[#1E1E1E]">{rate.nightlyRate}</span>
                    <span className="text-[10px] lg:text-xs text-[#64748B] block">/ night</span>
                  </td>

                  <td className="py-5 lg:py-6 px-4 lg:px-6 text-center">
                    <span className="font-extrabold text-sm lg:text-base text-[#EE2B47]">{rate.weeklyRate}</span>
                    <span className="text-[10px] lg:text-xs text-[#64748B] block">/ 7 nights</span>
                  </td>

                  <td className="py-5 lg:py-6 px-4 lg:px-6 text-center">
                    <span className="font-black text-sm lg:text-base text-[#1E1E1E]">{rate.monthlyRate}</span>
                    <span className="text-[10px] lg:text-xs text-[#64748B] block">/ 30 nights</span>
                  </td>

                  <td className="py-5 lg:py-6 px-6 lg:px-8 text-right">
                    <button
                      onClick={() => onSelectRoomBooking(rate.id)}
                      className="bg-[#1E1E1E] hover:bg-black text-white font-bold text-xs lg:text-sm px-4.5 py-2.5 rounded-full inline-flex items-center space-x-1.5 transition-all shadow-xs cursor-pointer"
                    >
                      <span>Book Stay</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#EE2B47]" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="grid grid-cols-1 md:hidden gap-4">
          {STAY_RATES_DATA.map((rate, idx) => (
            <motion.div 
              key={rate.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`bg-[#FAFAFA] border rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-4 ${
                rate.popular ? 'border-[#EE2B47] ring-1 ring-[#EE2B47]' : 'border-gray-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-extrabold text-base text-[#1E1E1E]">{rate.roomName}</h3>
                  {rate.popular && (
                    <span className="bg-[#EE2B47] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#64748B] leading-snug">{rate.tagline}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-white p-3 rounded-xl border border-gray-100 text-center">
                <div>
                  <span className="text-[10px] text-[#64748B] font-bold uppercase block">Nightly</span>
                  <span className="text-xs font-bold text-[#1E1E1E]">{rate.nightlyRate}</span>
                </div>
                <div className="border-x border-gray-200 px-1">
                  <span className="text-[10px] text-[#EE2B47] font-bold uppercase block">Weekly</span>
                  <span className="text-xs font-extrabold text-[#EE2B47]">{rate.weeklyRate}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#64748B] font-bold uppercase block">Monthly</span>
                  <span className="text-xs font-extrabold text-[#1E1E1E]">{rate.monthlyRate}</span>
                </div>
              </div>

              <button
                onClick={() => onSelectRoomBooking(rate.id)}
                className="w-full bg-[#1E1E1E] hover:bg-black text-white font-bold text-xs py-2.5 rounded-xl inline-flex items-center justify-center space-x-1.5 transition-all shadow-xs cursor-pointer"
              >
                <span>Select & Book</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#EE2B47]" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Note footer */}
        <div className="mt-6 text-center text-xs text-[#64748B] flex items-center justify-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#EE2B47] shrink-0" />
          <span>Rates are subject to seasonal availability. Contact Concierge for custom long-term leases.</span>
        </div>
      </motion.div>
    </section>
  );
};
