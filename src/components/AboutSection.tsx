import React, { useState } from 'react';
import { ShieldCheck, Utensils, Zap, MapPin, ChevronDown, ChevronUp, Clock, CreditCard, Award, ExternalLink, MessageCircle } from 'lucide-react';
import { LODGE_PHONE, WHATSAPP_LINK, LODGE_ADDRESS, GOOGLE_MAPS_LINK } from '../data/lodgeData';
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
      q: 'Where is Mass View Lodge located?',
      a: 'Mass View Lodge is located at Plot 19062, Thabo Mbeki Road, Mass Media Area, Lusaka, Zambia. It is conveniently situated close to major media houses, corporate offices, and central commercial areas.'
    },
    {
      q: 'What types of conference and event facilities are available?',
      a: 'We offer versatile conference and meeting rooms suitable for corporate workshops, trainings, seminars, board meetings, and strategy sessions, as well as grounds and venue spaces for social celebrations like birthdays, anniversaries, and private functions.'
    },
    {
      q: 'How do I inquire about room rates and conference venue hire?',
      a: 'You can contact our reception directly via Phone or WhatsApp at +260 777 137 344 or use the booking inquiry form on this website to receive customized packages and current availability.'
    },
    {
      q: 'Is there catering available for meetings and events?',
      a: 'Yes, we provide on-site catering including tea breaks, buffet meals, refreshments, and custom menu options tailored to your conference or event requirements.'
    },
    {
      q: 'Is secure parking available on the premises?',
      a: 'Yes, Mass View Lodge features secure, gated on-site parking with 24/7 security personnel for all resident guests and event attendees.'
    },
    {
      q: 'What are the check-in and check-out times?',
      a: 'Standard check-in begins from 14:00 (2:00 PM) and check-out is by 11:00 AM. Flexible arrangements can be coordinated with the front desk team upon request.'
    }
  ];

  return (
    <section id="about-section" className="py-8 sm:py-12 my-6 sm:my-10 px-4 sm:px-8 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-[#FAFAFA] border border-gray-200 px-4 py-1.5 rounded-full text-xs lg:text-sm font-extrabold text-[#EE2B47] uppercase tracking-widest shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#EE2B47]" />
            <span>Hospitality & Conference Excellence</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E1E1E] tracking-tight">
            Mass View Lodge & Conference Center
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-[#64748B] font-medium leading-relaxed">
            Your destination for comfortable accommodation, executive conference venues, and memorable private functions located on Thabo Mbeki Road in the Mass Media Area of Lusaka.
          </p>
        </div>

        {/* KEY HIGHLIGHT STATS BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 lg:p-8 bg-[#FAFAFA] rounded-2xl border border-gray-200/80 shadow-sm">
          <div className="text-center p-3 border-r border-gray-200/60 last:border-none">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#1E1E1E]">100%</div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Verified Property</div>
          </div>
          <div className="text-center p-3 border-r border-gray-200/60 last:border-none">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#EE2B47]">Prime</div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Mass Media Location</div>
          </div>
          <div className="text-center p-3 border-r border-gray-200/60 last:border-none">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#1E1E1E]">24/7</div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Front Desk & Security</div>
          </div>
          <div className="text-center p-3">
            <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#EE2B47]">Events</div>
            <div className="text-[11px] lg:text-xs font-bold text-[#64748B] uppercase tracking-wider mt-0.5">Conferences & Grounds</div>
          </div>
        </div>

        {/* INTERACTIVE NAVIGATION TABS */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-gray-200 pb-3">
          {[
            { id: 'story', label: 'Our Story & Hospitality' },
            { id: 'pillars', label: 'Lodge & Venue Features' },
            { id: 'location', label: 'Mass Media Location' },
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
              <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Comfort & Venue Excellence in Lusaka</span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1E1E1E]">
                Dedicated to Restful Stays & Productive Gatherings
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Located at Plot 19062, Thabo Mbeki Road in the Mass Media Area, Mass View Lodge (also known as Mass View Lodge and Conference Center) provides a warm, hospitable environment for both resident guests and event organizers in Lusaka.
              </p>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Whether you are attending business meetings in Lusaka, hosting corporate seminars and workshops, organizing private celebrations, or seeking a quiet retreat, our dedicated team is committed to delivering exceptional service.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <div className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm text-xs font-bold text-[#1E1E1E]">
                  <ShieldCheck className="w-4 h-4 text-[#EE2B47]" />
                  <span>24/7 Gated Security & Parking</span>
                </div>
                <div className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm text-xs font-bold text-[#1E1E1E]">
                  <Utensils className="w-4 h-4 text-[#EE2B47]" />
                  <span>Dining & Event Catering</span>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-lg group h-64 sm:h-80">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
                alt="Mass View Lodge & Conference Center"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-bold text-[#EE2B47]">Mass View Lodge</p>
                <p className="text-[11px] text-white/80 mt-0.5">Plot 19062, Thabo Mbeki Road, Mass Media Area, Lusaka</p>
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
              <h4 className="font-bold text-[#1E1E1E] text-sm">24/7 Guarded Security</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Gated perimeter with round-the-clock security personnel and secure parking for resident guests and visitors.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#EE2B47] shadow-sm">
                <Utensils className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Dining & Event Catering</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Full catering service for conference tea breaks, corporate lunches, buffet meals, and private banquet events.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#1E1E1E] shadow-sm">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Backup Power & Utilities</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Reliable backup power systems ensuring continuous lighting, connectivity, and uninterrupted events.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#25D366] shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Daily Housekeeping</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Dedicated daily cleaning, fresh linens, tidy rooms, and responsive front desk assistance throughout your stay.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#EE2B47] shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Conference & Meeting Halls</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Flexible venue configurations suitable for board meetings, seminars, group trainings, and corporate presentations.
              </p>
            </div>

            <div className="p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#EE2B47] shadow-sm">
                <CreditCard className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1E1E1E] text-sm">Flexible Direct Payment</h4>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Convenient payment options via Mobile Money, Bank Transfer, Card payment, or Cash at the front desk.
              </p>
            </div>
          </div>
        )}

        {/* TAB CONTENT 3: PRIME ENVIRONS */}
        {activeTab === 'location' && (
          <div className="bg-[#FAFAFA] p-6 sm:p-8 rounded-3xl border border-gray-200 space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Neighborhood Advantage</span>
                <h3 className="text-lg sm:text-2xl font-bold text-[#1E1E1E]">Mass Media Area, Lusaka, Zambia</h3>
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
                <span className="text-[10px] font-black text-[#EE2B47] uppercase tracking-wider bg-red-50 px-2.5 py-1 rounded-full">Immediate Access</span>
                <h4 className="font-bold text-[#1E1E1E] text-sm">Thabo Mbeki Road</h4>
                <p className="text-xs text-[#64748B]">Central arterial connecting corporate hubs, media companies, and Lusaka commercial centers.</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <span className="text-[10px] font-black text-[#1E1E1E] uppercase tracking-wider bg-gray-100 px-2.5 py-1 rounded-full">5–7 Min Drive</span>
                <h4 className="font-bold text-[#1E1E1E] text-sm">EastPark & Arcades Malls</h4>
                <p className="text-xs text-[#64748B]">Premier shopping, banking halls, cafes, international dining, and entertainment.</p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                <span className="text-[10px] font-black text-[#EE2B47] uppercase tracking-wider bg-red-50 px-2.5 py-1 rounded-full">8–10 Min Drive</span>
                <h4 className="font-bold text-[#1E1E1E] text-sm">Lusaka Central CBD</h4>
                <p className="text-xs text-[#64748B]">Rapid connectivity to government ministries, bank headquarters, and diplomatic missions.</p>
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
            <h3 className="text-lg sm:text-xl font-bold text-white">Experience Mass View Lodge & Conference Center</h3>
            <p className="text-xs text-[#CBD5E1]">Inquire today for comfortable lodging, meeting venues, and event catering.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {onOpenBooking && (
              <button
                onClick={onOpenBooking}
                className="bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-xs px-6 py-3 rounded-full transition-all shadow-md cursor-pointer"
              >
                Inquire & Book
              </button>
            )}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#1E1E1E] hover:bg-gray-100 font-extrabold text-xs px-5 py-3 rounded-full transition-all shadow-md flex items-center space-x-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Inquiries</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
