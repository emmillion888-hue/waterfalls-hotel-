import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone, MessageCircle, Home, Building2, BedDouble, Tag, MapPin, MessageSquare, PhoneCall } from 'lucide-react';
import { NavTab, RoomTab, Language } from '../types';
import { Logo } from './Logo';
import { LanguageToggle } from './LanguageToggle';
import { LODGE_PHONE, WHATSAPP_LINK } from '../data/lodgeData';

interface ModusHeroProps {
  activeNavTab: NavTab;
  onSelectNavTab: (tab: NavTab) => void;
  activeRoomTab: RoomTab;
  onSelectRoomTab: (roomTab: RoomTab) => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenBooking: (roomId?: string) => void;
  onOpenVideoTour?: () => void;
}

export const ModusHero: React.FC<ModusHeroProps> = ({
  activeNavTab,
  onSelectNavTab,
  activeRoomTab,
  lang,
  onToggleLang,
  onOpenBooking
}) => {
  const [activeVid, setActiveVid] = useState<'A' | 'B'>('A');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const videoRefA = useRef<HTMLVideoElement>(null);
  const videoRefB = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const isTransitioning = useRef(false);

  const videoSrc = "https://res.cloudinary.com/ewsuif8l/video/upload/f_auto,q_auto/InShot_20260730_100104982_bnxlkw.mp4";

  useEffect(() => {
    const vidA = videoRefA.current;
    if (!vidA) return;

    vidA.muted = true;
    vidA.defaultMuted = true;
    vidA.playsInline = true;

    const handleInteraction = () => {
      if (videoRefA.current) videoRefA.current.play().catch(() => {});
      if (videoRefB.current) videoRefB.current.play().catch(() => {});
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
    };

    const playPromise = vidA.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        window.addEventListener('click', handleInteraction);
        window.addEventListener('touchstart', handleInteraction);
        window.addEventListener('scroll', handleInteraction, { passive: true });
      });
    }

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
    };
  }, []);

  const handleTimeUpdate = (current: 'A' | 'B') => {
    if (current !== activeVid) return;
    const activeEl = current === 'A' ? videoRefA.current : videoRefB.current;
    const inactiveEl = current === 'A' ? videoRefB.current : videoRefA.current;

    if (activeEl && inactiveEl && activeEl.duration && !isNaN(activeEl.duration)) {
      const timeLeft = activeEl.duration - activeEl.currentTime;
      if (timeLeft <= 0.6 && !isTransitioning.current) {
        isTransitioning.current = true;
        inactiveEl.currentTime = 0;
        inactiveEl.muted = true;
        inactiveEl.playsInline = true;
        
        const nextTarget = current === 'A' ? 'B' : 'A';
        inactiveEl.play().then(() => {
          setActiveVid(nextTarget);
          setTimeout(() => {
            isTransitioning.current = false;
          }, 800);
        }).catch(() => {
          isTransitioning.current = false;
        });
      }
    }
  };

  const handleEnded = (current: 'A' | 'B') => {
    if (current === activeVid) {
      const nextTarget = current === 'A' ? 'B' : 'A';
      const inactiveEl = current === 'A' ? videoRefB.current : videoRefA.current;
      if (inactiveEl) {
        inactiveEl.currentTime = 0;
        inactiveEl.play().catch(() => {});
        setActiveVid(nextTarget);
      }
      isTransitioning.current = false;
    }
  };

  const navItems = [
    { id: 'home', label: lang === 'ny' ? 'Munyumba' : 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'about', label: lang === 'ny' ? 'Zatukwana' : 'About Us', icon: <Building2 className="w-4 h-4" /> },
    { id: 'rooms', label: lang === 'ny' ? 'Zipinda' : 'Rooms & Suites', icon: <BedDouble className="w-4 h-4" /> },
    { id: 'packages', label: lang === 'ny' ? 'Mitengo' : 'Stay Packages', icon: <Tag className="w-4 h-4" /> },
    { id: 'guide', label: lang === 'ny' ? 'Arani A Mderani' : 'Local Guide', icon: <MapPin className="w-4 h-4" /> },
    { id: 'reviews', label: lang === 'ny' ? 'Maganizo' : 'Reviews', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'contact', label: lang === 'ny' ? 'Lankhulani' : 'Contacts', icon: <PhoneCall className="w-4 h-4" /> },
  ];

  const posterSrc = "https://res.cloudinary.com/ewsuif8l/video/upload/so_0,f_auto,q_auto/InShot_20260730_100104982_bnxlkw.jpg";

  return (
    <section className="relative w-auto mx-1.5 sm:mx-3 rounded-[24px] sm:rounded-3xl overflow-hidden bg-[#0F0D0C] text-white shadow-xl my-2 sm:my-3 min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex flex-col justify-between">
      
      {/* CLEAN FULL-WIDTH BEDROOM BACKGROUND VIDEO (NO FILTERS OR OVERLAYS) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {!videoError ? (
          <>
            <video
              ref={videoRefA}
              autoPlay
              muted
              playsInline
              preload="auto"
              onTimeUpdate={() => handleTimeUpdate('A')}
              onEnded={() => handleEnded('A')}
              onError={() => setVideoError(true)}
              poster={posterSrc}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                activeVid === 'A' ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>

            <video
              ref={videoRefB}
              muted
              playsInline
              preload="auto"
              onTimeUpdate={() => handleTimeUpdate('B')}
              onEnded={() => handleEnded('B')}
              onError={() => setVideoError(true)}
              poster={posterSrc}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                activeVid === 'B' ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          </>
        ) : (
          <iframe
            src="https://player.cloudinary.com/embed/?cloud_name=ewsuif8l&public_id=InShot_20260730_100104982_bnxlkw&autoplay=true&muted=true&loop=true&controls=false"
            className="w-full h-full object-cover pointer-events-none scale-150"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            title="A Lodge Zambia Hero Background Video"
          />
        )}
      </div>
      
      {/* TOP WHITE ROUNDED NAVIGATION BAR */}
      <header className="relative z-30 w-full px-2 sm:px-4 pt-2 sm:pt-3 pb-1">
        <div className="w-full bg-white rounded-full px-2.5 sm:px-5 py-1 sm:py-1.5 shadow-md flex items-center justify-between gap-2">
          
          {/* Left: Exact Original Uploaded A Lodge Zambia Logo */}
          <button
            type="button"
            onClick={() => {
              onSelectNavTab('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center shrink-0 cursor-pointer bg-transparent border-0 p-0"
            title="A Lodge Zambia - Return to Home"
          >
            <Logo size="sm" className="h-11 sm:h-12" />
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 shrink-0">
            {navItems.map((tab) => {
              const isActive = activeNavTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectNavTab(tab.id as NavTab)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#18181B] text-white font-extrabold'
                      : 'text-[#475569] hover:text-[#18181B] hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Header Actions: EN/NY Switcher, Red Book Button & Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageToggle currentLang={lang} onToggle={onToggleLang} />

            <button
              type="button"
              onClick={() => {
                onOpenBooking(activeRoomTab);
                setMobileMenuOpen(false);
              }}
              className="bg-[#EE2B47] hover:bg-[#d8233e] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Book</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F1F5F9] hover:bg-gray-200 text-[#18181B] transition-colors cursor-pointer border border-gray-200 flex items-center justify-center shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION DRAWER OVERLAY */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 bg-[#18181B]/95 backdrop-blur-xl border border-white/20 rounded-2xl p-3.5 sm:p-4 shadow-2xl flex flex-col space-y-2 z-50 text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-1 px-1">
                <span className="text-[11px] xs:text-xs font-extrabold text-[#EE2B47] uppercase tracking-wider">Navigation Menu</span>
                <span className="text-[10px] xs:text-[11px] text-gray-300">A Lodge Zambia</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {navItems.map((tab) => {
                  const isActive = activeNavTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        onSelectNavTab(tab.id as NavTab);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center space-x-2.5 px-3 py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-colors text-left cursor-pointer ${
                        isActive
                          ? 'bg-[#EE2B47] text-white shadow-md font-extrabold'
                          : 'text-gray-200 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className={isActive ? 'text-white' : 'text-[#EE2B47]'}>{tab.icon}</span>
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Direct Quick Call/WhatsApp Bar in Mobile Drawer */}
              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                <a
                  href={`tel:${LODGE_PHONE.replace(/\s+/g, '')}`}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 px-3 rounded-xl flex items-center justify-center space-x-1.5 font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#EE2B47]" />
                  <span className="truncate">{LODGE_PHONE}</span>
                </a>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-black p-2 rounded-xl flex items-center justify-center transition-colors shrink-0"
                  title="WhatsApp Concierge"
                >
                  <MessageCircle className="w-4 h-4 fill-black" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* CENTERED HERO TYPOGRAPHY & RESERVATION BUTTON */}
      <div className="relative z-20 w-full text-center flex flex-col items-center justify-center px-4 sm:px-6 py-10 my-auto">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-[9.5vw] sm:text-[54px] lg:text-[72px] font-black tracking-tight leading-none text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {lang === 'ny' ? 'TUKULANDIRANI' : 'WELCOME TO'}
          </h1>

          <h2 className="text-[8.2vw] sm:text-[48px] lg:text-[64px] font-black tracking-tight leading-[1.08] text-[#FF334B] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] mt-1.5 sm:mt-2">
            A LODGE ZAMBIA
          </h2>

          <p className="mt-3 sm:mt-4 text-[13px] sm:text-base lg:text-xl font-extrabold tracking-[0.07em] leading-snug text-white uppercase max-w-[340px] sm:max-w-2xl lg:max-w-4xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
            {lang === 'ny'
              ? 'MALO YANU ACHINSINSI KU FOXDALE, LUSAKA'
              : 'YOUR EXECUTIVE SANCTUARY IN FOXDALE, LUSAKA'}
          </p>

          <div className="mt-7 sm:mt-8">
            <button
              type="button"
              onClick={() => onOpenBooking(activeRoomTab)}
              className="bg-[#F2294B] hover:bg-[#dc2040] text-white px-5 min-[375px]:px-7 sm:px-10 py-3.5 sm:py-4 rounded-full font-bold text-[14px] min-[375px]:text-[15px] sm:text-base lg:text-lg shadow-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {lang === 'ny'
                ? 'Sunga Chochitika Yanuyanu (K749 pa usiku)'
                : 'Reserve Your Stay (K749 per night)'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom spacer matching reference vertical balance */}
      <div className="h-6 sm:h-10 shrink-0" aria-hidden="true" />

    </section>
  );
};


