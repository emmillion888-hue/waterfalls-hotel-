import React, { useState } from 'react';
import { Star, ShieldCheck, Utensils, Zap, MapPin, ChevronDown, ChevronUp, Clock, CreditCard, Award, ExternalLink, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK, LODGE_ADDRESS, GOOGLE_MAPS_LINK } from '../data/lodgeData';
import { Language } from '../types';

interface AboutSectionProps {
  lang?: Language;
  onOpenBooking?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<'story' | 'pillars' | 'location' | 'faqs'>('story');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      q: 'What are the check-in and check-out times?',
      a: 'Standard check-in begins at 14:00 (2:00 PM), and check-out is by 11:00 AM. Early check-in or late check-out options are available upon request, subject to room availability.'
    },
    {
      q: 'Is there a kitchen in the rooms for self-catering?',
      a: 'Yes! Every room and executive suite features a private, fully equipped kitchen with a microwave, refrigerator, electric kettle, cookware, and dining utensils.'
    },
    {
      q: 'How far is A Lodge Zambia from the airport?',
      a: 'We are located approximately 25 minutes drive from Kenneth Kaunda International Airport (LUN). Private chauffeured airport transfers can be booked directly through our concierge.'
    },
    {
      q: 'Is there continuous power supply during load-shedding?',
      a: 'Absolutely. We have 24/7 automatic back-up power systems ensuring uninterrupted lighting, Wi-Fi, refrigeration, and security throughout your stay.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept Zambian Kwacha (ZMW), US Dollars (USD), VISA & MasterCard credit/debit cards, Airtel Money, MTN Mobile Money, and direct bank wire transfers.'
    },
    {
      q: 'How close is the lodge to shopping and restaurants?',
      a: 'Foxdale Court Shopping Mall is just a 3-minute walk (~300 meters) away. You will find Pick n Pay supermarket, artisan cafes, dessert shops, restaurants, and 24/7 ATMs.'
    }
  ];

  return (
    <section id="about-section" className="py-8 sm:py-12 my-6 sm:my-10 px-4 sm:px-8 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-[#FAFAFA] border border-gray-200 px-4 py-1.5 rounded-full text-xs lg:text-sm font-extrabold text-[#EE2B47] uppercase tracking-widest shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#EE2B47]" />
            <span>Our Heritage & Hospitality Philosophy</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E1E1E] tracking-tight">
            A Signature Executive Sanctuary in Foxdale, Lusaka
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-[#64748B] font-medium leading-relaxed">
            Combining modern elegance with genuine Zambian warmth. Designed for corporate executives, international diplomats, and discerning travelers seeking peaceful luxury.
          </p>
        </div>

        {/* KEY HIGHLIGHT STATS BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 lg:p-8 bg-[#FAFAFA] rounded-2xl border border-gray-200/80 shadow-sm">
          <div className="text-center p-3 md:border-r md:border-gray-200/60">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#1E1E1E]">100%</div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Verified Property</div>
          </div>
          <div className="text-center p-3 md:border-r md:border-gray-200/60">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#EE2B47]">3 Min</div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Walk to Foxdale Mall</div>
          </div>
          <div className="text-center p-3 md:border-r md:border-gray-200/60">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#1E1E1E]">24/7</div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Guarded Security</div>
          </div>
          <div className="text-center p-3">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#EE2B47] inline-flex items-center justify-center gap-1.5">
              <span>4.9</span>
              <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-[#EE2B47] text-[#EE2B47]" />
            </div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Guest Satisfaction</div>
          </div>
        </div>

        {/* INTERACTIVE NAVIGATION TABS */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-gray-200 pb-3">
          {[
            { id: 'story', label: 'Our Story & Vision' },
            { id: 'pillars', label: 'Hospitality Pillars' },
            { id: 'location', label: 'Prime Environs' },
            { id: 'faqs', label: 'FAQs & Policies' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1E1E1E] text-white shadow-md'
                  : 'bg-[#FAFAFA] text-[#64748B] hover:text-[#1E1E1E] border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB CONTENT 1: OUR STORY & VISION */}
        {activeTab === 'story' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#FAFAFA] p-6 sm:p-8 rounded-3xl border border-gray-200/90 shadow-sm animate-fade-in">
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Lusaka's Home of Comfort</span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1E1E1E]">
                Created for Rest, Security & Distinctive Living
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Tucked away in the serene, elevated enclave of Foxdale, A Lodge Zambia was designed as an executive sanctuary for travelers who value privacy without compromising on location. 
              </p>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Whether you are staying for a weekend corporate trip, a long-term diplomatic assignment, or a quiet family getaway, our main executive lodge offers self-contained rooms and suites furnished with custom executive decor, private kitchens, and rainfall bathrooms.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <div className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm text-xs font-bold text-[#1E1E1E]">
                  <ShieldCheck className="w-4 h-4 text-[#EE2B47]" />
                  <span>Private Electronic Gates</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm text-xs font-bold text-[#1E1E1E]">
                  <Utensils className="w-4 h-4 text-[#EE2B47]" />
                  <span>Private In-Suite Kitchens</span>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-lg group h-64 sm:h-80">
              <img
                src="https://res.cloudinary.com/ewsuif8l/image/upload/v1785467391/Dusk_building_exterior_photo_enh__202607310508_vz5chl.jpg"
                alt="A Lodge Zambia Building Exterior at Dusk"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-bold text-[#EE2B47]">A Lodge Zambia Dusk Sanctuary</p>
                <p className="text-[11px] text-white/80 mt-0.5">Quiet executive surroundings in Foxdale, Lusaka</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT 2: HOSPITALITY PILLARS */}
        {activeTab === 'pillars' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-fade-in">
            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#EE2B47] shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">24/7 Guarded Perimeter</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Constant security guards, electric perimeter fencing, and high-definition CCTV monitoring ensure absolute safety for our guests and vehicles.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#EE2B47] shadow-sm">
                <Utensils className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">In-Suite Kitchenette</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Enjoy full culinary freedom with microwave, fridge, kettle, and cookware in every suite, plus custom breakfast options.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#1E1E1E] shadow-sm">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">24/7 Power & High-Speed Fiber</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Uninterrupted solar power backup and dedicated fiber Wi-Fi throughout all lodge areas.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#25D366] shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Daily Maid Housekeeping</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Professional daily room cleaning, bed making, fresh towels, and laundry/ironing service available upon request.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#EE2B47] shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Personal Concierge Service</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                On-call assistance for airport pickups, rental cars, local restaurant bookings, and safari excursion planning.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#EE2B47] shadow-sm">
                <CreditCard className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Flexible Direct Payments</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Easy payment via Mobile Money (Airtel/MTN), Bank Deposits, Card processing, or Cash upon arrival.
              </p>
            </div>
          </div>
        )}

        {/* TAB CONTENT 3: PRIME ENVIRONS */}
        {activeTab === 'location' && (
          <div className="bg-[#FAFAFA] p-6 sm:p-8 rounded-3xl border border-gray-200 space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Neighborhood Privilege</span>
                <h3 className="text-lg sm:text-2xl font-bold text-[#1E1E1E]">Olanimas Quarters, Foxdale, Lusaka</h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-1">{LODGE_ADDRESS}</p>
              </div>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1E1E1E] hover:bg-black text-white px-4 py-2.5 rounded-full text-xs font-extrabold inline-flex items-center space-x-2 transition-all shadow-sm shrink-0 self-start md:self-center"
              >
                <MapPin className="w-4 h-4 text-[#EE2B47]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-white/60" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <span className="text-[10px] font-black text-[#EE2B47] uppercase tracking-wider bg-red-50 px-2.5 py-1 rounded-full">3 Min Walk</span>
                <h4 className="font-bold text-[#1E1E1E] text-sm">Foxdale Court Mall</h4>
                <p className="text-xs text-[#64748B]">Pick n Pay, cafes, ice cream parlor, restaurants, and 24/7 ATMs right at your doorstep.</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <span className="text-[10px] font-black text-[#1E1E1E] uppercase tracking-wider bg-gray-100 px-2.5 py-1 rounded-full">25 Min Drive</span>
                <h4 className="font-bold text-[#1E1E1E] text-sm">Kenneth Kaunda Airport (LUN)</h4>
                <p className="text-xs text-[#64748B]">Direct access via Great East Rd avoiding central city gridlock.</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <span className="text-[10px] font-black text-[#EE2B47] uppercase tracking-wider bg-red-50 px-2.5 py-1 rounded-full">Nearby Attraction</span>
                <h4 className="font-bold text-[#1E1E1E] text-sm">Meanwood Mutumbi Waterfalls</h4>
                <p className="text-xs text-[#64748B]">Scenic nature walking trails and natural waterfall cascades just 10 minutes drive.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT 4: FAQS ACCORDION */}
        {activeTab === 'faqs' && (
          <div className="space-y-3 max-w-4xl mx-auto animate-fade-in">
            <h3 className="text-center font-bold text-[#1E1E1E] text-lg mb-4">Frequently Asked Questions</h3>
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl overflow-hidden bg-[#FAFAFA] transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 text-left font-bold text-[#1E1E1E] text-xs sm:text-sm flex items-center justify-between gap-3 hover:bg-gray-100/80 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#EE2B47] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-[#64748B] leading-relaxed border-t border-gray-200/60 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* BOTTOM ACTION CTA */}
        <div className="bg-[#1E1E1E] text-white p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-white">Experience Executive Luxury in Lusaka</h3>
            <p className="text-xs text-[#CBD5E1]">Reserve your executive room or suite directly for best guaranteed rates.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {onOpenBooking && (
              <button
                onClick={onOpenBooking}
                className="bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-xs px-6 py-3 rounded-full transition-all shadow-md cursor-pointer"
              >
                Book Your Stay
              </button>
            )}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#1E1E1E] hover:bg-gray-100 font-extrabold text-xs px-5 py-3 rounded-full transition-all shadow-md flex items-center space-x-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
