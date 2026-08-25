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
      q: 'Where is Mass View Lodge located?',
      a: 'Mass View Lodge is situated at Plot 19062, Thabo Mbeki Road, Mass Media Area, Lusaka, Zambia. It is conveniently situated close to major media houses, corporate offices, and central commercial areas.'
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
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] text-[#1E1E1E]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-[#1E1E1E] text-white flex items-center justify-between border-b border-gray-200">
          <div>
            <span className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Mass Media Area, Lusaka, Zambia</span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">About Mass View Lodge</h2>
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
            { id: 'overview', label: 'Story & Hospitality' },
            { id: 'pillars', label: 'Lodge & Venue Features' },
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
                  "Mass View Lodge and Conference Center" — Located at Plot 19062, Thabo Mbeki Road in Lusaka's Mass Media Area, offering comfortable accommodation, executive conference venues, and event grounds.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#1E1E1E] text-base lg:text-lg mb-2">Our Hospitality & Conference Experience</h3>
                <p className="text-[#64748B] text-xs sm:text-sm lg:text-base leading-relaxed">
                  Mass View Lodge provides a peaceful and professional setting for business travelers, workshop delegates, families, and organizations in Lusaka. Our facilities include comfortable guest rooms, well-appointed meeting halls, dining and catering services, secure parking, and round-the-clock front desk support.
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
                    <h4 className="font-bold text-[#1E1E1E] text-sm lg:text-base">Safety & Facilities</h4>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">24/7 guarded security perimeter, gated entrance, secure parking, backup electricity, conference halls, and event grounds.</p>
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
                  <h4 className="font-bold text-xs sm:text-sm text-[#1E1E1E]">24/7 Guarded Security</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#64748B]">Gated perimeter, round-the-clock security personnel, and secure parking for guests and event attendees.</p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-gray-200 rounded-2xl space-y-1.5">
                <div className="flex items-center space-x-2 text-[#EE2B47]">
                  <Utensils className="w-4 h-4" />
                  <h4 className="font-bold text-xs sm:text-sm text-[#1E1E1E]">Dining & Catering</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#64748B]">Full catering service for conference tea breaks, corporate lunches, buffet meals, and private banquet events.</p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-gray-200 rounded-2xl space-y-1.5">
                <div className="flex items-center space-x-2 text-[#1E1E1E]">
                  <Zap className="w-4 h-4 text-[#EE2B47]" />
                  <h4 className="font-bold text-xs text-[#1E1E1E]">Conference & Event Venues</h4>
                </div>
                <p className="text-xs text-[#64748B]">Versatile indoor conference halls and outdoor grounds for celebrations and corporate functions.</p>
              </div>

              <div className="p-4 bg-[#FAFAFA] border border-gray-200 rounded-2xl space-y-1.5">
                <div className="flex items-center space-x-2 text-[#25D366]">
                  <Clock className="w-4 h-4" />
                  <h4 className="font-bold text-xs text-[#1E1E1E]">Daily Housekeeping & Wi-Fi</h4>
                </div>
                <p className="text-xs text-[#64748B]">Immaculate daily housekeeping, backup electricity, and wireless internet connectivity.</p>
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
          <span className="text-xs text-[#64748B]">Contact & Inquiries: {LODGE_PHONE}</span>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1E1E1E] hover:bg-black text-white px-5 py-2.5 rounded-full text-xs font-extrabold transition-all shadow-md cursor-pointer"
          >
            Inquire via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
