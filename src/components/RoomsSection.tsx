import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BedDouble, Users, Maximize, ArrowRight, Eye, Video, Calendar, Sparkles } from 'lucide-react';
import { ROOMS_DATA } from '../data/lodgeData';
import { Room } from '../types';

interface RoomsSectionProps {
  onSelectRoom: (room: Room) => void;
  onOpenBooking: (roomId: string) => void;
  onOpenVideoTour: (room: Room) => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({
  onSelectRoom,
  onOpenBooking,
  onOpenVideoTour,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Find room object by ID
  const getRoom = (id: string): Room => {
    return ROOMS_DATA.find((r) => r.id === id) || ROOMS_DATA[0];
  };

  // 'Noir' Photo Grid Items arrangement
  const gridItems = [
    {
      id: 'exec-main',
      roomId: 'executive',
      title: 'Luxury Suite',
      subtitle: 'Expansive private living lounge & super king bedroom',
      price: 'K1,450',
      image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785460292/InShot_20260729_143030202_idjh84.jpg',
      spanClass: 'col-span-12 lg:col-span-8',
      heightClass: 'h-[360px] sm:h-[440px] lg:h-[480px]',
      badge: 'Accommodation',
      specs: '75 m² • 2-3 Guests • Super King Bed'
    },
    {
      id: 'sig-main',
      roomId: 'signature',
      title: 'Garden View Room',
      subtitle: 'Tailored for quiet rest, focus & executive comfort',
      price: 'K950',
      image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785464032/watermark-removed-1785463420352_x0mdq3.png',
      spanClass: 'col-span-12 sm:col-span-6 lg:col-span-4',
      heightClass: 'h-[360px] sm:h-[440px] lg:h-[480px]',
      badge: 'Accommodation',
      specs: '50 m² • 2 Guests • Custom King Bed'
    },
    {
      id: 'deluxe-main',
      roomId: 'deluxe',
      title: 'King Suite',
      subtitle: 'Modern comfort with high-end furnishings & hot shower',
      price: 'K850',
      image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785461975/file_000000000aec820aba6c75774c2985a9_cssoap.png',
      spanClass: 'col-span-12 sm:col-span-6 lg:col-span-4',
      heightClass: 'h-[320px] sm:h-[380px]',
      badge: 'Accommodation',
      specs: '42 m² • 2 Guests • King Size Bed'
    },
    {
      id: 'exec-lounge',
      roomId: 'executive',
      title: 'Living Lounge',
      subtitle: 'Separate sofa area for relaxation and hosting',
      price: 'K1,450',
      image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785460100/file_0000000013ec81f498452113d200c041_em7jth.png',
      spanClass: 'col-span-12 sm:col-span-6 lg:col-span-4',
      heightClass: 'h-[320px] sm:h-[380px]',
      badge: 'Accommodation',
      specs: 'Living Room Space'
    },
    {
      id: 'sig-work',
      roomId: 'signature',
      title: 'Executive Workspace Room',
      subtitle: 'Handcrafted wooden desk & quiet workspace',
      price: 'K950',
      image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785464018/watermark-removed-1785463264026_ooswvx.png',
      spanClass: 'col-span-12 sm:col-span-6 lg:col-span-4',
      heightClass: 'h-[320px] sm:h-[380px]',
      badge: 'Accommodation',
      specs: 'Handcrafted Accents'
    },
    {
      id: 'deluxe-interior',
      roomId: 'deluxe',
      title: 'Private Bedroom Suite',
      subtitle: 'Air conditioning, TV, mini-fridge & daily housekeeping',
      price: 'K850',
      image: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785462100/file_00000000c0ac820a84944ded99cc62d4_wtdgqa.png',
      spanClass: 'col-span-12',
      heightClass: 'h-[280px] sm:h-[340px]',
      badge: 'Accommodation',
      specs: 'Air-Conditioned Comfort'
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-8 sm:my-12" id="room-selector">
      {/* Clean White Background Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-gray-100 space-y-8 sm:space-y-10">
        
        {/* Section Minimal Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 pb-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#1E1E1E] uppercase tracking-widest bg-[#F8FAFC] px-3.5 py-1.5 rounded-full border border-gray-200">
              <BedDouble className="w-4 h-4 text-[#EE2B47]" />
              <span>Accommodation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1E1E1E] tracking-tight">
              Rooms & Accommodation
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#64748B] font-medium leading-relaxed">
              Editorial gallery featuring our rooms and suites in Lusaka, Zambia — starting from K850 per night.
            </p>
          </div>

          {/* Single Unified Rate Label */}
          <div className="shrink-0 bg-[#18181B] text-white px-5 py-2.5 rounded-full shadow-md flex items-center space-x-2 border border-gray-800">
            <span className="text-xs uppercase font-extrabold tracking-widest text-gray-300">From:</span>
            <span className="text-base sm:text-lg font-black text-white">K850</span>
            <span className="text-xs font-normal text-gray-300">/ night</span>
          </div>
        </div>

        {/* Noir Photo Grid with Scroll Rotation Turn Animations */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-8">
          {gridItems.map((item, idx) => {
            const roomObj = getRoom(item.roomId);
            // Alternate rotation turns (-3.5 deg to +3.5 deg) for scroll reveal
            const initialRotation = idx % 2 === 0 ? -3.5 : 3.5;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.93, rotate: initialRotation, y: 35 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.7,
                  delay: (idx % 3) * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  rotate: idx % 2 === 0 ? 1 : -1,
                  scale: 1.015,
                  transition: { duration: 0.3 },
                }}
                className={`${item.spanClass} ${item.heightClass} relative rounded-3xl overflow-hidden border border-gray-200/90 shadow-md group bg-[#FAFAFA] transition-all hover:border-[#18181B] flex flex-col justify-between`}
              >
                {/* Background Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="absolute inset-0 w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-110"
                />

                {/* Minimal Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity group-hover:opacity-90" />

                {/* Top Badges */}
                <div className="relative z-10 p-4 sm:p-6 flex items-center justify-between gap-2">
                  <span className="bg-white/95 backdrop-blur-md text-[#18181B] text-[10px] sm:text-xs font-black uppercase px-3 py-1 rounded-full shadow-sm tracking-wider border border-white/40">
                    {item.badge}
                  </span>

                  <div className="flex items-center space-x-2">
                    <span className="bg-[#18181B]/90 backdrop-blur-md text-white text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full shadow-md border border-white/20">
                      {item.price} <span className="text-[10px] font-normal text-gray-300">/ night</span>
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenVideoTour(roomObj);
                      }}
                      className="p-2 rounded-full bg-white/90 hover:bg-[#EE2B47] text-[#18181B] hover:text-white transition-all shadow-md cursor-pointer"
                      title="4K Video Tour"
                    >
                      <Video className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Bottom Minimal Content Overlay & CTA */}
                <div className="relative z-10 p-5 sm:p-7 text-white space-y-3">
                  <div>
                    <span className="text-[10px] sm:text-xs font-semibold text-gray-300 uppercase tracking-widest block mb-1">
                      {item.specs}
                    </span>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white group-hover:text-amber-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed max-w-xl line-clamp-2 mt-1">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Action Buttons: View Suite & Primary 'Book Now' Button */}
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onOpenBooking(item.roomId)}
                      className="bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-full inline-flex items-center space-x-2 shadow-lg transition-all hover:scale-105 cursor-pointer shrink-0"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onSelectRoom(roomObj)}
                      className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-xs sm:text-sm px-4 py-2.5 sm:py-3 rounded-full inline-flex items-center space-x-1.5 transition-all cursor-pointer border border-white/30"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Suite</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Editorial Footer Note */}
        <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] font-medium gap-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#EE2B47]" />
            <span>All rooms include private bathroom, hot shower, air conditioning, TV & Wi-Fi.</span>
          </div>

          <button
            onClick={() => onOpenBooking('deluxe')}
            className="text-[#18181B] font-bold hover:text-[#EE2B47] transition-colors underline cursor-pointer"
          >
            Inquire or Book Reservation Directly →
          </button>
        </div>

      </div>
    </section>
  );
};


