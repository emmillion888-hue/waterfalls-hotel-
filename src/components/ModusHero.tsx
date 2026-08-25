import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Calendar, Phone, MessageCircle, Home, Building2, BedDouble, Tag, MapPin, MessageSquare, PhoneCall, ShieldCheck } from 'lucide-react';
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
    if (vidA) {
      vidA.muted = true;
      vidA.defaultMuted = true;
      vidA.playsInline = true;
      
      const playPromise = vidA.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          const handleInteraction = () => {
            if (videoRefA.current) videoRefA.current.play().catch(() => {});
            if (videoRefB.current) videoRefB.current.play().catch(() => {});
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('touchstart', handleInteraction);
            window.removeEventListener('scroll', handleInteraction);
          };
          window.addEventListener('click', handleInteraction);
          window.addEventListener('touchstart', handleInteraction);
          window.addEventListener('scroll', handleInteraction, { passive: true });
        });
      }
    }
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

  return (
    <section className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0F0D0C] text-white shadow-2xl border border-white/20 my-2 sm:my-3 min-h-[480px] sm:min-h-[540px] lg:min-h-[640px] xl:min-h-[700px] flex flex-col justify-between">
      
      {/* CLEAN BACKGROUND VIDEO WITH DUAL-PLAYER CROSSFADE LOOPING */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        
        {/* Dual Video Elements for Imperceptible Smooth Crossfade Restart */}
        {!videoError ? (
          <>
            <video
              ref={videoRefA}
              muted
              playsInline
              preload="metadata"
              onTimeUpdate={() => handleTimeUpdate('A')}
              onEnded={() => handleEnded('A')}
              onError={() => setVideoError(true)}
              poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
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
              preload="none"
              onTimeUpdate={() => handleTimeUpdate('B')}
              onEnded={() => handleEnded('B')}
              onError={() => setVideoError(true)}
              poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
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
            title="Mass View Lodge Hero Background Video"
          />
        )}
      </div>
      
      {/* TOP HEADER NAVIGATION BAR */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-30 w-full px-1.5 xs:px-3 sm:px-6 pt-2 sm:pt-3 pb-1"
      >
        <div className="w-full bg-white/95 backdrop-blur-md rounded-full px-2 xs:px-3.5 sm:px-6 py-1 xs:py-1.5 shadow-xl border border-white/50 flex items-center justify-between gap-1 xs:gap-2 sm:gap-3">
          
          {/* Left: Single Logo */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              onSelectNavTab('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
            title="Mass View Lodge - Return to Home"
          >
            <Logo size="sm" className="h-6 xs:h-7 sm:h-9" />
          </motion.div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 sm:space-x-1.5 shrink-0">
            {navItems.map((tab) => {
              const isActive = activeNavTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectNavTab(tab.id as NavTab)}
                  className={`px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#18181B] text-white shadow-sm font-black'
                      : 'text-[#475569] hover:text-[#18181B] hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Header Actions: Language Switcher, Book Stay & Hamburger for Mobile */}
          <div className="flex items-center space-x-1 xs:space-x-1.5 sm:space-x-2 shrink-0">
            <LanguageToggle currentLang={lang} onToggle={onToggleLang} />

            <button
              onClick={() => {
                onOpenBooking(activeRoomTab);
                setMobileMenuOpen(false);
              }}
              className="bg-[#EE2B47] hover:bg-[#d4223d] text-white px-2 xs:px-3 sm:px-4 py-1 sm:py-1.5 rounded-full font-extrabold text-[10px] xs:text-xs flex items-center space-x-1 transition-all shadow-md cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Calendar className="w-3 h-3 xs:w-3.5 xs:h-3.5" />
              <span className="hidden sm:inline">Book Stay</span>
              <span className="sm:hidden">Book</span>
            </button>

            {/* Mobile/Tablet Hamburger Toggle (Hidden on Desktop lg:hidden) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1 xs:p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-[#18181B] transition-colors cursor-pointer border border-gray-200 shrink-0"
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
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="lg:hidden mt-2 bg-[#18181B]/95 backdrop-blur-xl border border-white/20 rounded-2xl p-3.5 sm:p-4 shadow-2xl flex flex-col space-y-2 z-50 text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-1 px-1">
                <span className="text-[11px] xs:text-xs font-extrabold text-[#EE2B47] uppercase tracking-wider">Navigation Menu</span>
                <span className="text-[10px] xs:text-[11px] text-gray-300">Mass View Lodge</span>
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
                      className={`flex items-center space-x-2.5 px-3 py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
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
      </motion.div>

      {/* DISPLAY TYPOGRAPHY - BOLDER & LARGER FOR LAPTOPS */}
      <div className="relative z-20 w-full text-center overflow-hidden py-6 sm:py-8 lg:py-14 select-none flex flex-col items-center justify-center px-3 sm:px-6 my-auto">
        <div className="w-full max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto p-2 sm:p-6 lg:p-8 flex flex-col items-center">
          
          {/* Top Catchy Welcome Greeting */}
          <motion.h1 
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[8.5vw] sm:text-[6.5vw] lg:text-[76px] xl:text-[92px] 2xl:text-[104px] font-black tracking-tight leading-none text-white uppercase pointer-events-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] whitespace-nowrap"
          >
            {lang === 'ny' ? 'TUKULANDIRANI' : 'WELCOME TO'}
          </motion.h1>

          {/* Brand Display Name in High-Contrast Red */}
          <motion.h2 
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-[7vw] sm:text-[5.5vw] lg:text-[64px] xl:text-[78px] 2xl:text-[90px] font-black tracking-tight leading-none text-[#FF3B56] uppercase pointer-events-none drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)] mt-1.5 sm:mt-2.5 lg:mt-4 whitespace-nowrap"
          >
            MASS VIEW LODGE
          </motion.h2>

          {/* Catchy Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 sm:mt-4 lg:mt-6 text-xs sm:text-sm lg:text-xl xl:text-2xl font-extrabold tracking-widest text-white uppercase max-w-2xl lg:max-w-5xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] px-4 py-1"
          >
            <span>{lang === 'ny' ? 'Malo Yanu Ochititsa Misonkhano ku Lusaka, Zambia' : 'Lodge & Conference Center • Lusaka, Zambia'}</span>
          </motion.p>

          {/* Action Button */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-6 lg:mt-9"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 35px -10px rgba(238,43,71,0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenBooking(activeRoomTab)}
              className="bg-[#EE2B47] hover:bg-[#d4223d] text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-3.5 lg:py-4.5 rounded-full font-extrabold text-xs sm:text-sm lg:text-xl shadow-2xl transition-all cursor-pointer flex items-center space-x-2 border border-white/40 whitespace-nowrap"
            >
              <span>{lang === 'ny' ? 'Sunga Chochitika Yanuyanu (K500 pa usiku)' : 'Reserve Your Stay (From K500/night)'}</span>
            </motion.button>
          </motion.div>

        </div>
      </div>

    </section>
  );
};


