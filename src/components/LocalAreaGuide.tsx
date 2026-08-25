import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin, Navigation, ExternalLink, Clock, Compass, Footprints,
  ShoppingCart, Coffee, IceCream, Utensils, Landmark, Smile, Building2, Zap, ShieldCheck
} from 'lucide-react';
import { LOCAL_ATTRACTIONS, FOXDALE_COURT_FEATURES, GOOGLE_MAPS_LINK } from '../data/lodgeData';
import { Language } from '../types';

interface LocalAreaGuideProps {
  lang: Language;
}

export const LocalAreaGuide: React.FC<LocalAreaGuideProps> = () => {
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const categories = ['All', 'Shopping & Nearby', 'Tours & Culture', 'Dining', 'Transit'];

  const filteredAttractions = selectedCat === 'All'
    ? LOCAL_ATTRACTIONS
    : LOCAL_ATTRACTIONS.filter((a) => a.category === selectedCat);

  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-5 h-5 text-[#EE2B47]" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5 text-[#EE2B47]" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#EE2B47]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#EE2B47]" />;
      case 'Landmark':
        return <Landmark className="w-5 h-5 text-[#EE2B47]" />;
      case 'ShoppingCart':
        return <ShoppingCart className="w-5 h-5 text-[#EE2B47]" />;
      case 'Coffee':
        return <Coffee className="w-5 h-5 text-[#EE2B47]" />;
      case 'IceCream':
        return <IceCream className="w-5 h-5 text-[#EE2B47]" />;
      case 'Smile':
      default:
        return <Smile className="w-5 h-5 text-[#EE2B47]" />;
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-3 sm:px-6 my-6 sm:my-10" id="area-guide">
      <motion.div 
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-3xl p-4 sm:p-8 lg:p-10 shadow-xl space-y-8"
      >
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-[11px] sm:text-xs font-bold text-[#1E1E1E] uppercase tracking-wider bg-[#F1F5F9] px-3 py-1 rounded-full border border-gray-200">
              <Compass className="w-3.5 h-3.5 text-[#EE2B47]" />
              <span>Mass Media Area • Lusaka Environs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1E1E1E] tracking-tight break-words">
              Location & Nearby Guide
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#64748B] leading-relaxed font-medium">
              Strategically located at Plot 19062, Thabo Mbeki Road in the Mass Media Area with seamless connectivity across Lusaka.
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 bg-[#1E1E1E] hover:bg-black text-white font-bold text-xs sm:text-sm lg:text-base px-5 py-3 rounded-full transition-all shadow-md shrink-0 focus-visible:ring-2 focus-visible:ring-black w-full sm:w-auto"
          >
            <MapPin className="w-4 h-4 text-[#EE2B47]" />
            <span className="whitespace-nowrap">Open Google Maps Route</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
        </div>

        {/* LOCATION & GETTING HERE PHOTO GALLERY */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <span className="text-[10px] sm:text-xs font-bold text-[#EE2B47] uppercase tracking-wider block">Access & Neighborhood</span>
              <h3 className="text-lg sm:text-xl font-bold text-[#1E1E1E]">Strategic Mass Media Location</h3>
            </div>
            <span className="text-xs text-[#64748B]">Lusaka, Zambia</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-[#FAFAFA] rounded-2xl overflow-hidden border border-gray-200/90 shadow-sm group flex flex-col justify-between"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                  alt="Thabo Mbeki Road Corridor"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-white/95 text-[#1E1E1E] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-xs">
                  Thabo Mbeki Road
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-sm text-[#1E1E1E] group-hover:text-[#EE2B47] transition-colors">
                  Mass Media Corridor
                </h4>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                  Convenient access to major broadcast houses, commercial headquarters, and embassies.
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-[#FAFAFA] rounded-2xl overflow-hidden border border-gray-200/90 shadow-sm group flex flex-col justify-between"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                  alt="EastPark & Arcades Malls"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-white/95 text-[#1E1E1E] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-xs">
                  5–7 Min to Malls
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-sm text-[#1E1E1E] group-hover:text-[#EE2B47] transition-colors">
                  Shopping & Dining Hubs
                </h4>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                  Fast drive to EastPark Mall, Arcades Shopping Centre, and major business parks.
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-[#FAFAFA] rounded-2xl overflow-hidden border border-gray-200/90 shadow-sm group flex flex-col justify-between"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80"
                  alt="Lusaka CBD & Cultural Landmarks"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-white/95 text-[#1E1E1E] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-xs">
                  8–10 Min to CBD
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-sm text-[#1E1E1E] group-hover:text-[#EE2B47] transition-colors">
                  Central Business District
                </h4>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                  Direct arterial routes to ministries, corporate head offices, and Lusaka museums.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* MASS MEDIA AREA FEATURED HIGHLIGHT */}
        <div className="bg-[#FAFAFA] border border-gray-200 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-gray-200 gap-3">
            <div>
              <div className="flex items-center space-x-2 text-[#EE2B47] mb-1">
                <Footprints className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1E1E1E]">Mass View Lodge Advantage</span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#1E1E1E] break-words">
                Mass Media Area & Thabo Mbeki Road
              </h3>
              <p className="text-xs sm:text-sm lg:text-base text-[#64748B] mt-1 max-w-xl font-medium">
                Plot 19062, Thabo Mbeki Road — an ideal central location for business delegates, workshop attendees, and travelers in Lusaka.
              </p>
            </div>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-bold text-white bg-[#1E1E1E] hover:bg-black px-4 py-2 rounded-full transition-all shrink-0 self-start md:self-center shadow-sm"
            >
              <span>Map Directions</span>
              <ExternalLink className="w-3 h-3 text-[#EE2B47]" />
            </motion.a>
          </div>

          {/* Authentic Icon-Based List for Nearby Amenities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {FOXDALE_COURT_FEATURES.map((feat, idx) => (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-3.5 sm:p-4 border border-gray-200/80 hover:border-[#1E1E1E] transition-all flex items-start space-x-3 shadow-sm group"
              >
                <div className="p-2.5 rounded-xl bg-[#1E1E1E] shrink-0 group-hover:bg-black transition-colors">
                  {getFeatureIcon(feat.iconName)}
                </div>

                <div className="overflow-hidden min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <h4 className="text-xs sm:text-sm lg:text-base font-bold text-[#1E1E1E] truncate group-hover:text-[#EE2B47] transition-colors">
                      {feat.name}
                    </h4>
                    <span className="text-[9px] sm:text-[10px] font-extrabold text-[#1E1E1E] bg-[#F1F5F9] px-2 py-0.5 rounded-full shrink-0 border border-gray-200">
                      {feat.category}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#64748B] leading-snug break-words">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#1E1E1E]">Nearby Lusaka Points of Interest</h3>
            <span className="text-xs sm:text-sm text-[#64748B]">Filter by interest</span>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  selectedCat === cat
                    ? 'bg-[#1E1E1E] text-white shadow-md'
                    : 'bg-white text-[#475569] hover:text-[#1E1E1E] border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredAttractions.map((place, idx) => (
              <motion.div
                key={place.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="bg-[#FAFAFA] rounded-2xl overflow-hidden border border-gray-200 flex flex-col justify-between transition-all hover:border-[#1E1E1E] shadow-md group"
              >
                <div className="relative h-44 w-full overflow-hidden p-2">
                  <img
                    src={place.image}
                    alt={place.name}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  <span className="absolute top-4 left-4 bg-white/95 text-[#1E1E1E] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-md border border-gray-100">
                    {place.category}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#1E1E1E]">
                    <span className="inline-flex items-center space-x-1 bg-white/95 px-2.5 py-1 rounded-full shadow-md border border-gray-100 font-bold text-[10px]">
                      <Navigation className="w-3 h-3 text-[#EE2B47]" />
                      <span>{place.distance}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1 bg-white/95 px-2.5 py-1 rounded-full shadow-md border border-gray-100 font-bold text-[10px]">
                      <Clock className="w-3 h-3 text-[#EE2B47]" />
                      <span>{place.driveTime}</span>
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="text-sm sm:text-base lg:text-lg font-bold text-[#1E1E1E] group-hover:text-[#EE2B47] transition-colors">
                      {place.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 leading-relaxed break-words">
                      {place.description}
                    </p>
                  </div>

                  {place.mapUrl && (
                    <a
                      href={place.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-2 border-t border-gray-200 text-xs sm:text-sm font-bold text-[#1E1E1E] hover:text-[#EE2B47] inline-flex items-center space-x-1 transition-colors"
                    >
                      <span>View Directions</span>
                      <ExternalLink className="w-3 h-3 text-[#EE2B47]" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};
