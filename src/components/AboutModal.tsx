import React, { useState } from 'react';
import { X, MapPin, ShieldCheck, ExternalLink, Utensils, Zap, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { LODGE_PHONE, WHATSAPP_LINK, LODGE_ADDRESS, GOOGLE_MAPS_LINK } from '../data/lodgeData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'pillars' | 'faqs'>('overview');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!isOpen) return null;

  const faqs = [
    {
      q: 'What makes A Lodge Zambia unique in Foxdale?',
      a: 'We combine single-building executive privacy with fully self-contained room suites, private kitchenettes, 24/7 guarded security, and continuous power backup just 3 minutes walk from Foxdale Court Mall.'
    },
    {
      q: 'What are the check-in and check-out procedures?',
      a: 'Check-in starts at 14:00 (2:00 PM) and check-out is by 11:00 AM. Flexible timings can be requested through our 24/7 concierge.'
    },
    {
      q: 'Are private airport transfers available?',
      a: 'Yes, private chauffeured transfers to and from Kenneth Kaunda International Airport (LUN) can be arranged with our concierge team.'
    },
    {
      q: 'Do rooms include private cooking facilities?',
      a: 'Every executive room and suite includes a private kitchen equipped with a microwave, fridge, kettle, and cookware.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] text-[#1E1E1E]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#1E1E1E] text-white flex items-center justify-between border-b border-gray-200">
          <div>
            <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Foxdale, Lusaka, Zambia</span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">About A Lodge Zambia</h2>
          </div>
          <button
            onClick={onClose}
            className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-gray-200 bg-[#FAFAFA] px-4 pt-3 gap-2">
          {[
            { id: 'overview', label: 'Story & Vision' },
            { id: 'pillars', label: 'Hospitality Pillars' },
            { id: 'faqs', label: 'FAQs & Policies' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-2.5 px-3.5 text-xs sm:text-sm font-extrabold transition-all border-b-2 cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#EE2B47] text-[#EE2B47]'
                  : 'border-transparent text-[#64748B] hover:text-[#1E1E1E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-6 text-[#1E1E1E] text-sm leading-relaxed bg-white">
          {activeTab === 'overview' && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex items-start space-x-3 bg-[#FAFAFA] border border-gray-200 p-4 rounded-2xl shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#EE2B47] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm lg:text-base text-[#1E1E1E] font-medium italic">
                  "Lusaka's Home of Comfort" — Nestled in the quiet residential enclave of Foxdale, A Lodge Zambia combines modern architectural elegance with authentic Zambian hospitality.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#1E1E1E] text-base lg:text-lg mb-2">Our Vision & Commitment</h3>
                <p className="text-[#64748B] text-xs sm:text-sm lg:text-base leading-relaxed">
                  Designed exclusively as a single-building executive lodge, our retreat offers peaceful rooms and executive suites. Every room features air conditioning, sound insulation, high-speed Wi-Fi, smart TV, and plush bedding.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-gray-200 p-4 rounded-2xl bg-[#FAFAFA] flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#EE2B47] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#1E1E1E] text-sm lg:text-base">Prime Location</h4>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">{LODGE_ADDRESS}</p>
                    <a
                      href={GOOGLE_MAPS_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] sm:text-xs font-bold text-[#1E1E1E] hover:underline inline-flex items-center space-x-1 mt-1.5"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3 h-3 text-[#EE2B47]" />
                    </a>
                  </div>
                </div>

                <div className="border border-gray-200 p-4 rounded-2xl bg-[#FAFAFA] flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-[#EE2B47] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#1E1E1E] text-sm lg:text-base">Peace & Privacy</h4>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">24/7 guarded security perimeter, gated entrance, private parking, and solar power backup.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pillars' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
              <div className="p-4 bg-[#FAFAFA] border border-gray-200 rounded-2xl space-y-1.5">
                <div className="flex items-center space-x-2 text-[#EE2B47]">
                  <ShieldCheck className="w-4 h-4" />
                  <h4 className="font-bold text-xs sm:text-sm text-[#1E1E1E]">Guarded Perimeter</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#64748B]">24/7 security personnel, electric fencing, and safe off-street parking.</p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-gray-200 rounded-2xl space-y-1.5">
                <div className="flex items-center space-x-2 text-[#EE2B47]">
                  <Utensils className="w-4 h-4" />
                  <h4 className="font-bold text-xs sm:text-sm text-[#1E1E1E]">Private Kitchens</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#64748B]">Microwave, kettle, fridge, cooktop, and diningware inside every suite.</p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-gray-200 rounded-2xl space-y-1.5">
                <div className="flex items-center space-x-2 text-[#1E1E1E]">
                  <Zap className="w-4 h-4 text-[#EE2B47]" />
                  <h4 className="font-bold text-xs text-[#1E1E1E]">Solar Power Backup</h4>
                </div>
                <p className="text-xs text-[#64748B]">Continuous uninterrupted electricity and high-speed fiber internet.</p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-gray-200 rounded-2xl space-y-1.5">
                <div className="flex items-center space-x-2 text-[#25D366]">
                  <Clock className="w-4 h-4" />
                  <h4 className="font-bold text-xs text-[#1E1E1E]">Daily Housekeeping</h4>
                </div>
                <p className="text-xs text-[#64748B]">Daily room cleaning, fresh linens, towels, and laundry service upon request.</p>
              </div>
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="space-y-3 animate-fade-in">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden bg-[#FAFAFA]">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full p-3.5 text-left font-bold text-[#1E1E1E] text-xs flex items-center justify-between gap-2 hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#EE2B47] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="p-3.5 pt-0 text-xs text-[#64748B] leading-relaxed border-t border-gray-200/60 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAFAFA] border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[#64748B]">Contact Concierge: {LODGE_PHONE}</span>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1E1E1E] hover:bg-black text-white px-5 py-2.5 rounded-full text-xs font-extrabold transition-all shadow-md cursor-pointer"
          >
            Connect via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
