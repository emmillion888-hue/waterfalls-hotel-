import React, { useState } from 'react';
import { Phone, MessageCircle, Send, Calendar } from 'lucide-react';
import { NavTab, RoomTab, Room, Language, StayPackage } from './types';
import { LODGE_PHONE, WHATSAPP_PHONE, WHATSAPP_BACKUP_PHONE, WHATSAPP_LINK, TELEGRAM_LINK, ROOMS_DATA } from './data/lodgeData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ModusHero } from './components/ModusHero';
import { TrustBadges } from './components/TrustBadges';
import { RoomsSection } from './components/RoomsSection';
import { StayPackagesSection } from './components/StayPackagesSection';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { AboutGallerySection } from './components/AboutGallerySection';
import { LocalAreaGuide } from './components/LocalAreaGuide';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Logo } from './components/Logo';
import { LanguageToggle } from './components/LanguageToggle';
import { RecentlyViewed } from './components/RecentlyViewed';
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingConcierge } from './components/FloatingConcierge';
import { StickyBookingBar } from './components/StickyBookingBar';
import { RoomModal } from './components/RoomModal';
import { FacilitiesModal } from './components/FacilitiesModal';
import { AboutModal } from './components/AboutModal';
import { ContactModal } from './components/ContactModal';
import { BookingModal } from './components/BookingModal';
import { RoomGalleryModal } from './components/RoomGalleryModal';
import { VideoTourModal } from './components/VideoTourModal';
import { WeatherWidget } from './components/WeatherWidget';

export default function App() {
  const [activeNavTab, setActiveNavTab] = useState<NavTab>('home');
  const [activeRoomTab, setActiveRoomTab] = useState<RoomTab>('deluxe');
  const [lang, setLang] = useState<Language>('en');

  // Modals
  const [selectedRoomModal, setSelectedRoomModal] = useState<Room | null>(null);
  const [showFacilitiesModal, setShowFacilitiesModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingRoomId, setBookingRoomId] = useState<string>('deluxe');
  const [bookingPackage, setBookingPackage] = useState<StayPackage | null>(null);

  // Gallery & Video Tour
  const [galleryRoom, setGalleryRoom] = useState<Room | null>(null);
  const [videoTourRoom, setVideoTourRoom] = useState<Room | null>(null);

  // Recently Viewed Tracking
  const [recentlyViewed, setRecentlyViewed] = useState<Room[]>([]);

  const trackRoomView = (room: Room) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((r) => r.id !== room.id);
      return [room, ...filtered].slice(0, 3);
    });
  };

  // Navigation tab switcher
  const handleNavSelect = (tab: NavTab) => {
    setActiveNavTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'rooms') {
      const el = document.getElementById('room-selector');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'packages') {
      const el = document.getElementById('stay-packages');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'about') {
      const el = document.getElementById('about-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        setShowAboutModal(true);
      }
    } else if (tab === 'guide') {
      const el = document.getElementById('area-guide');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'reviews') {
      const el = document.getElementById('reviews-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'facilities') {
      const el = document.getElementById('facilities-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        setShowFacilitiesModal(true);
      }
    } else if (tab === 'contact') {
      setShowContactModal(true);
    }
  };

  // Suite Tab selection
  const handleRoomSelect = (roomTab: RoomTab) => {
    setActiveRoomTab(roomTab);
    const room = ROOMS_DATA.find((r) => r.id === roomTab) || ROOMS_DATA[0];
    setSelectedRoomModal(room);
    trackRoomView(room);
  };

  const handleOpenBooking = (roomId: string = 'deluxe', pkg: StayPackage | null = null) => {
    setBookingRoomId(roomId);
    setBookingPackage(pkg);
    setShowBookingModal(true);
  };

  return (
    <ErrorBoundary>
    <div className="min-h-[100dvh] bg-[#D6E0EA] text-[#1E1E1E] font-sans overflow-x-hidden selection:bg-[#1E1E1E] selection:text-white relative">
      {/* Top Scroll Indicator Bar */}
      <ScrollProgress />

      {/* Floating Concierge & Scroll to top */}
      <FloatingConcierge />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1550px] mx-auto flex flex-col justify-between shadow-2xl">
        
        {/* HERO SECTION WITH UNIFIED HEADER NAVBAR */}
        <ModusHero
          activeNavTab={activeNavTab}
          onSelectNavTab={handleNavSelect}
          activeRoomTab={activeRoomTab}
          onSelectRoomTab={handleRoomSelect}
          lang={lang}
          onToggleLang={setLang}
          onOpenBooking={handleOpenBooking}
          onOpenVideoTour={() => {
            const room = ROOMS_DATA.find((r) => r.id === activeRoomTab) || ROOMS_DATA[0];
            setVideoTourRoom(room);
          }}
        />

        {/* TRUST BADGES BAR */}
        <TrustBadges lang={lang} />

        {/* LUXURY SUITES SHOWCASE SECTION */}
        <RoomsSection
          onSelectRoom={(r) => {
            setSelectedRoomModal(r);
            trackRoomView(r);
          }}
          onOpenBooking={(roomId) => handleOpenBooking(roomId)}
          onOpenVideoTour={(r) => setVideoTourRoom(r)}
        />

        {/* STAY LONGER & SAVE RATES SECTION */}
        <StayPackagesSection
          onSelectRoomBooking={(roomId) => handleOpenBooking(roomId)}
        />

        {/* IN-DEPTH ABOUT US & HOSPITALITY PHILOSOPHY SECTION */}
        <AboutSection
          lang={lang}
          onOpenBooking={() => handleOpenBooking(activeRoomTab)}
        />

        {/* ABOUT & PROPERTY GALLERY SECTION */}
        <AboutGallerySection />

        {/* FACILITIES & AMENITIES SECTION */}
        <FacilitiesSection
          onOpenFacilitiesModal={() => setShowFacilitiesModal(true)}
        />

        {/* LOCAL AREA GUIDE SECTION */}
        <LocalAreaGuide lang={lang} />

        {/* GUEST REVIEWS & RATINGS SECTION */}
        <ReviewsSection />

        {/* FREQUENTLY ASKED QUESTIONS (FAQ) SECTION */}
        <FaqSection lang={lang} />

        {/* RECENTLY VIEWED SUITES TRACKER */}
        <RecentlyViewed
          rooms={recentlyViewed}
          onSelectRoom={(r) => {
            setSelectedRoomModal(r);
            trackRoomView(r);
          }}
        />

        {/* FOOTER */}
        <footer className="w-full bg-black/80 backdrop-blur-lg border-t border-white/10 pt-12 pb-32 sm:pb-16 px-4 sm:px-8 mt-12 text-[#F5EFE6] rounded-t-3xl shadow-2xl">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            {/* Col 1: Brand info */}
            <div className="space-y-3">
              <div className="inline-flex items-center">
                <Logo size="md" variant="dark" />
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                Lusaka's premier executive retreat. Serene executive suites, authentic Zambian hospitality, and modern luxury tucked away in Foxdale, Lusaka.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Navigation</h4>
              <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                <li><button onClick={() => handleNavSelect('home')} className="hover:text-white transition-colors cursor-pointer">Home</button></li>
                <li><button onClick={() => handleNavSelect('about')} className="hover:text-white transition-colors cursor-pointer">About Us</button></li>
                <li><button onClick={() => handleNavSelect('rooms')} className="hover:text-white transition-colors cursor-pointer">Rooms & Suites</button></li>
                <li><button onClick={() => handleNavSelect('packages')} className="hover:text-white transition-colors cursor-pointer">Stay Longer Rates</button></li>
                <li><button onClick={() => handleNavSelect('guide')} className="hover:text-white transition-colors cursor-pointer">Foxdale Local Guide</button></li>
                <li><button onClick={() => handleNavSelect('reviews')} className="hover:text-white transition-colors cursor-pointer">Guest Reviews</button></li>
                <li><button onClick={() => { const el = document.getElementById('faq-section'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors cursor-pointer">Frequently Asked Questions</button></li>
                <li><button onClick={() => handleNavSelect('contact')} className="hover:text-white transition-colors cursor-pointer">Contact Concierge</button></li>
              </ul>
            </div>

            {/* Col 3: Nearby Highlights & Real-Time Weather */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Foxdale Environs</h4>
              <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                <li>Foxdale Court Mall (3 min walk)</li>
                <li>Pick n Pay Supermarket</li>
                <li>Cafes & Artisan Coffee</li>
                <li>Ice Cream & Dessert Shop</li>
                <li>Restaurants & 24/7 ATMs</li>
                <li>Meanwood Mutumbi Waterfall</li>
              </ul>
              {/* Real-time Lusaka Weather Widget */}
              <WeatherWidget />
            </div>

            {/* Col 4: Contact details */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#EE2B47] uppercase tracking-widest">Contact Concierge</h4>
              <p className="text-xs text-[#94A3B8]">Olanimas Quarters, Off Zambezi Rd, Foxdale, Lusaka, Zambia</p>
              <p className="text-xs text-white font-bold mt-1">Phone: {LODGE_PHONE}</p>
              <p className="text-xs text-[#25D366] font-bold">WhatsApp: {WHATSAPP_PHONE}</p>
              <p className="text-[10px] text-[#CBD5E1]">Alternative Line: {WHATSAPP_BACKUP_PHONE}</p>
              <button
                onClick={() => handleOpenBooking()}
                className="mt-3 bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-xs px-4 py-2 rounded-full transition-all shadow-md cursor-pointer"
              >
                Book Your Stay
              </button>
            </div>
          </div>

          {/* BOTTOM QUICK ACTIONS & CONTACT BAR */}
          <div className="max-w-7xl mx-auto my-8 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Phone Button */}
              <a
                href={`tel:${LODGE_PHONE.replace(/\s+/g, '')}`}
                className="flex items-center space-x-2 bg-white text-[#18181B] px-4 py-2 rounded-full border border-gray-200 shadow-sm text-xs font-extrabold hover:bg-gray-100 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-[#EE2B47] stroke-[2.5]" />
                <span className="whitespace-nowrap">{LODGE_PHONE}</span>
              </a>

              {/* WhatsApp Button */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                className="w-9 h-9 rounded-full bg-[#25D366] text-black hover:bg-[#20bd5a] flex items-center justify-center transition-all shadow-sm cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-black" />
              </a>

              {/* Telegram Button */}
              <a
                href={TELEGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="Telegram Concierge"
                className="w-9 h-9 rounded-full bg-white/20 text-white hover:bg-[#0088cc] flex items-center justify-center transition-all shadow-sm cursor-pointer border border-white/20"
              >
                <Send className="w-4 h-4 fill-current" />
              </a>
            </div>

            <div className="flex flex-wrap items-center space-x-3 gap-y-2">
              {/* Language Switcher Bar */}
              <LanguageToggle currentLang={lang} onToggle={setLang} />

              {/* Book Stay Button with Calendar */}
              <button
                onClick={() => handleOpenBooking(activeRoomTab)}
                className="bg-[#EE2B47] hover:bg-[#d4223d] text-white px-5 py-2 rounded-full font-black text-xs flex items-center space-x-2 transition-all shadow-md cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Book Stay</span>
              </button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#94A3B8] gap-2">
            <p>© {new Date().getFullYear()} A Lodge Zambia. All rights reserved.</p>
            <p>Foxdale, Lusaka • 100% Verified Property</p>
          </div>
        </footer>

        {/* STICKY FLOATING BOOKING BAR ON SCROLL */}
        <StickyBookingBar onOpenBooking={() => handleOpenBooking(activeRoomTab)} />
      </div>

      {/* MODALS */}
      <RoomModal
        room={selectedRoomModal}
        onClose={() => setSelectedRoomModal(null)}
        onOpenBooking={(roomId) => handleOpenBooking(roomId)}
        onOpenGallery={(room) => setGalleryRoom(room)}
        onOpenVideoTour={(room) => setVideoTourRoom(room)}
      />

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        preselectedRoomId={bookingRoomId}
        preselectedPackage={bookingPackage}
      />

      <RoomGalleryModal
        room={galleryRoom}
        onClose={() => setGalleryRoom(null)}
      />

      <VideoTourModal
        room={videoTourRoom}
        onClose={() => setVideoTourRoom(null)}
      />

      <FacilitiesModal
        isOpen={showFacilitiesModal}
        onClose={() => setShowFacilitiesModal(false)}
      />

      <AboutModal
        isOpen={showAboutModal}
        onClose={() => setShowAboutModal(false)}
      />

      <ContactModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
      />
    </div>
    </ErrorBoundary>
  );
}
