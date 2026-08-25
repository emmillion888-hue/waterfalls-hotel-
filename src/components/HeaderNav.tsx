import React from 'react';
import { Phone, MessageCircle, Calendar, MapPin } from 'lucide-react';
import { NavTab, Language } from '../types';
import { LODGE_PHONE, WHATSAPP_LINK, TRANSLATIONS } from '../data/lodgeData';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';

interface HeaderNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenBooking: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  onSelectTab,
  lang,
  onToggleLang,
  onOpenBooking
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <header className="relative z-30 w-full flex flex-col md:flex-row items-center justify-between gap-3 px-3 sm:px-6 md:px-8 pt-4 sm:pt-6 pb-2 max-w-7xl mx-auto">
      {/* Top Left Corner Logo & Navigation Tabs */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto max-w-full overflow-x-auto no-scrollbar py-1">
        {/* Top-Left Corner Logo Container */}
        <div
          onClick={() => onSelectTab('home')}
          className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-full px-4 py-1.5 shadow-md flex items-center shrink-0 min-h-[46px] cursor-pointer hover:shadow-lg transition-all"
        >
          <Logo size="sm" />
        </div>

        {/* Navigation Tabs Pill */}
        <nav className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-full p-1.5 flex items-center space-x-1 sm:space-x-1.5 shadow-md mx-auto md:mx-0 w-max min-h-[46px]">
          <button
            onClick={() => onSelectTab('home')}
            className={`min-h-[38px] px-3.5 sm:px-4 lg:px-5 rounded-full text-xs lg:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
              activeTab === 'home'
                ? 'bg-[#1E1E1E] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#1E1E1E] hover:bg-gray-100/80'
            }`}
          >
            {t.home}
          </button>

          <button
            onClick={() => onSelectTab('rooms')}
            className={`min-h-[38px] px-3 sm:px-3.5 lg:px-4.5 rounded-full text-xs lg:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
              activeTab === 'rooms'
                ? 'bg-[#1E1E1E] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#1E1E1E] hover:bg-gray-100/80'
            }`}
          >
            {t.rooms}
          </button>

          <button
            onClick={() => onSelectTab('packages')}
            className={`min-h-[38px] px-3 sm:px-3.5 lg:px-4.5 rounded-full text-xs lg:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
              activeTab === 'packages'
                ? 'bg-[#1E1E1E] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#1E1E1E] hover:bg-gray-100/80'
            }`}
          >
            {t.packages}
          </button>

          <button
            onClick={() => onSelectTab('guide')}
            className={`min-h-[38px] px-3 sm:px-3.5 lg:px-4.5 rounded-full text-xs lg:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-[#1E1E1E] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#1E1E1E] hover:bg-gray-100/80'
            }`}
          >
            {t.guide}
          </button>

          <button
            onClick={() => onSelectTab('reviews')}
            className={`min-h-[38px] px-3 sm:px-3.5 lg:px-4.5 rounded-full text-xs lg:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
              activeTab === 'reviews'
                ? 'bg-[#1E1E1E] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#1E1E1E] hover:bg-gray-100/80'
            }`}
          >
            {t.reviews}
          </button>

          <button
            onClick={() => onSelectTab('facilities')}
            className={`min-h-[38px] px-3 sm:px-3.5 lg:px-4.5 rounded-full text-xs lg:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
              activeTab === 'facilities'
                ? 'bg-[#1E1E1E] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#1E1E1E] hover:bg-gray-100/80'
            }`}
          >
            {t.facilities}
          </button>

          <button
            onClick={() => onSelectTab('contact')}
            className={`min-h-[38px] px-3 sm:px-3.5 lg:px-4.5 rounded-full text-xs lg:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
              activeTab === 'contact'
                ? 'bg-[#1E1E1E] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#1E1E1E] hover:bg-gray-100/80'
            }`}
          >
            {t.contact}
          </button>
        </nav>
      </div>

      {/* Right Controls: Location, Language Toggle & Phone/WhatsApp */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        <div className="hidden xl:flex items-center space-x-1.5 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full border border-gray-100 shadow-sm text-xs lg:text-sm text-[#475569] font-medium">
          <MapPin className="w-3.5 h-3.5 text-[#EE2B47]" />
          <span>Lusaka, Zambia</span>
        </div>

        {/* Single HTML Download Button */}
        <a
          href="/mass-view-lodge-lusaka.html"
          download="mass-view-lodge-lusaka.html"
          target="_blank"
          rel="noopener noreferrer"
          title="Download complete standalone single-file HTML website"
          className="hidden sm:flex items-center space-x-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-full font-bold text-xs transition-all shadow-md cursor-pointer border border-emerald-500/30 whitespace-nowrap"
        >
          <span>Download .html</span>
        </a>

        {/* Dynamic Language Switcher */}
        <LanguageToggle currentLang={lang} onToggle={onToggleLang} />

        <div className="flex items-center space-x-2 bg-white/95 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full shadow-md border border-gray-100 min-h-[44px]">
          <a
            href={`tel:${LODGE_PHONE.replace(/\s+/g, '')}`}
            className="flex items-center space-x-1.5 text-[#1E1E1E] font-bold text-xs sm:text-sm lg:text-base hover:opacity-80 transition-opacity px-1"
          >
            <Phone className="w-3.5 h-3.5 text-[#1E1E1E] stroke-[2.5]" />
            <span className="hidden sm:inline whitespace-nowrap">{LODGE_PHONE}</span>
          </a>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-black p-2 rounded-full flex items-center justify-center transition-transform hover:scale-105 shadow-sm min-w-[32px] min-h-[32px]"
          >
            <MessageCircle className="w-3.5 h-3.5 stroke-[2.5] fill-black" />
          </a>

          <button
            onClick={onOpenBooking}
            className="bg-[#1E1E1E] hover:bg-black text-white px-4.5 py-2 rounded-full font-bold text-xs lg:text-sm flex items-center space-x-1.5 transition-all shadow-md focus-visible:ring-2 focus-visible:ring-black cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#EE2B47]" />
            <span>{t.bookNow}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
