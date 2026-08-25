import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Building2, Zap, Utensils, ArrowRight } from 'lucide-react';

interface FacilitiesSectionProps {
  onOpenFacilitiesModal?: () => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ onOpenFacilitiesModal }) => {
  const facilityHighlights = [
    {
      id: 'conference-events',
      title: 'Conference Halls & Meeting Venues',
      subtitle: 'Fully equipped spaces for corporate workshops, board meetings, trainings, and seminars',
      badge: 'Conference & Events',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
      icon: <Building2 className="w-5 h-5 text-[#EE2B47]" />
    },
    {
      id: 'dining-catering',
      title: 'Restaurant & Event Catering',
      subtitle: 'On-site dining, tea breaks, buffet catering packages, and custom event menus',
      badge: 'Dining & Catering',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      icon: <Utensils className="w-5 h-5 text-[#EE2B47]" />
    },
    {
      id: 'power-security',
      title: '24/7 Security, Backup Power & Wi-Fi',
      subtitle: 'Gated parking with security personnel, backup electricity, and fast wireless internet',
      badge: 'Safety & Comfort',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
      icon: <Zap className="w-5 h-5 text-[#EE2B47]" />
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-8 sm:my-12" id="facilities-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100 space-y-8"
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#1E1E1E] uppercase tracking-widest bg-[#F8FAFC] px-3.5 py-1.5 rounded-full border border-gray-200">
              <Sparkles className="w-4 h-4 text-[#EE2B47]" />
              <span>Lodge & Conference Amenities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1E1E1E] tracking-tight">
              Facilities & Venues
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#64748B] font-medium leading-relaxed">
              Equipped with modern conference rooms, comfortable guest lodging, event spaces, and dedicated catering on Thabo Mbeki Road.
            </p>
          </div>

          {onOpenFacilitiesModal && (
            <button
              onClick={onOpenFacilitiesModal}
              className="inline-flex items-center space-x-2 bg-[#18181B] hover:bg-black text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-full transition-all shadow-md shrink-0 cursor-pointer"
            >
              <span>View All Facilities</span>
              <ArrowRight className="w-4 h-4 text-[#EE2B47]" />
            </button>
          )}
        </div>

        {/* 3-Column Image Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilityHighlights.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="bg-[#FAFAFA] rounded-2xl overflow-hidden border border-gray-200/90 shadow-sm hover:border-[#1E1E1E] transition-all flex flex-col justify-between group"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[#18181B] text-[10px] sm:text-xs font-black uppercase px-3 py-1 rounded-full shadow-sm tracking-wider">
                  {item.badge}
                </span>

                <div className="absolute bottom-4 left-4 right-4 flex items-center space-x-2 text-white">
                  <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 shrink-0">
                    {item.icon}
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-white group-hover:text-amber-200 transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs sm:text-sm text-[#64748B] font-medium leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
