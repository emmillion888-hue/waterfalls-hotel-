import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Search, 
  HelpCircle, 
  Clock, 
  Car, 
  Wifi, 
  Zap, 
  CreditCard, 
  MapPin, 
  MessageCircle, 
  Phone
} from 'lucide-react';
import { LODGE_PHONE, WHATSAPP_LINK } from '../data/lodgeData';

interface FaqItem {
  id: string;
  category: 'Check-In & Out' | 'Amenities & Utilities' | 'Parking & Location' | 'Booking & Payments';
  icon: React.ElementType;
  question: string;
  questionNy?: string;
  answer: string;
  answerNy?: string;
}

interface FaqSectionProps {
  lang?: 'en' | 'ny';
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Check-In & Out',
    icon: Clock,
    question: 'What are the official check-in and check-out times?',
    questionNy: 'Nthawi ya fika ndi kuchoka ndi iti?',
    answer: 'Standard check-in is from 14:00 (2:00 PM) onwards, and check-out is by 11:00 AM. If you require early check-in or late check-out, please notify our 24/7 concierge ahead of time — we accommodate requests subject to room availability.',
    answerNy: 'Nthawi yokhazikika yolowera ndi kuyambira 14:00 (2:00 PM), ndipo kutuluka ndi nthawi ya 11:00 AM. Mukafuna kulowa mwansanga kapena kuchedwa kutuluka, dziwitsani ogwira ntchito athu pa nthawi iliyonse.'
  },
  {
    id: 'faq-2',
    category: 'Parking & Location',
    icon: Car,
    question: 'Is secure on-site parking available for guests?',
    questionNy: 'Kodi pamakhala malo otetezeka poyimitsa magalimoto?',
    answer: 'Yes! We provide complimentary, gated, and fully secured private parking on-site. The perimeter is guarded 24/7 with electric fencing, CCTV surveillance, and dedicated security personnel.',
    answerNy: 'Eeno! Timapereka malo oyimitsa magalimoto aulere, otsekedwa bwino komanso otetezedwa ndi alonda maola 24 pa tsiku.'
  },
  {
    id: 'faq-3',
    category: 'Amenities & Utilities',
    icon: Wifi,
    question: 'What amenities are provided inside each suite?',
    questionNy: 'Kodi m\'zipinda muli zinthu ziti?',
    answer: 'All suites are fully furnished with a television (TV), air conditioning, private en-suite bathroom with toilet and hot water shower, mini-fridge, spacious wardrobe, executive work desk, electric tea/coffee kettle, high-speed Wi-Fi, and daily housekeeping.',
    answerNy: 'Zipinda zonse zili ndi TV, ma air conditioner, bafu yaulere yokhala ndi chimbudzi ndi shawa ya madzi otentha, mini-fridge, wotchi/wardrobe ya zovala, tebulo logwirira ntchito, zinthu zakumwa za tiyi kapena khofi, komanso intaneti ya Wi-Fi.'
  },
  {
    id: 'faq-4',
    category: 'Amenities & Utilities',
    icon: Zap,
    question: 'How do you handle backup power and electricity in Lusaka?',
    questionNy: 'Mumaonetsetsa bwanji kuti magetsi asazime?',
    answer: 'We operate a dedicated solar inverter and backup generator system. This ensures reliable 24/7 electricity, hot water, room lighting, and high-speed Wi-Fi throughout your stay.',
    answerNy: 'Tili ndi makina a solar inverter komanso jenereta zodzipereka zomwe zimagwira ntchito nthawi yomweyo kuti magetsi, madzi otentha ndi intaneti zisadule.'
  },
  {
    id: 'faq-5',
    category: 'Parking & Location',
    icon: MapPin,
    question: 'Where is A Lodge Zambia located, and what is nearby?',
    questionNy: 'A Lodge Zambia ili kuti ndipo muli chiyani pafupi?',
    answer: 'We are situated in Foxdale, Lusaka (Olanimas Quarters, Off Zambezi Rd), just a 3-minute walk from Foxdale Court Mall. Pick n Pay supermarket, artisan cafes, ice cream shops, restaurants, and 24/7 ATMs are right around the corner.',
    answerNy: 'Tili m\'dera la Foxdale mu Lusaka, pa mtunda wa mphindi 3 zokha oyenda ndi mapazi kuchokera pa Foxdale Court Mall, pafupi ndi Pick n Pay, malo odyera komanso ma banki.'
  },
  {
    id: 'faq-6',
    category: 'Booking & Payments',
    icon: CreditCard,
    question: 'What payment methods do you accept?',
    questionNy: 'Munavomereza njira ziti zolipirira?',
    answer: 'We accept cash (ZMW, USD), Mobile Money (Airtel Money, MTN Money), direct bank transfers, and Visa/Mastercard payments. Receipts are provided immediately upon payment.',
    answerNy: 'Timalandira ndalama zathunthu (ZMW, USD), Mobile Money (Airtel Money, MTN Money), kusamutsa ku banki, komanso makhadi a Visa kapena Mastercard.'
  },
  {
    id: 'faq-7',
    category: 'Check-In & Out',
    icon: HelpCircle,
    question: 'Can you arrange airport or local transport for guests?',
    questionNy: 'Kodi mungasinthe zamayendedwe kapena kutenga anthu?',
    answer: 'Yes! Our concierge team can arrange private airport transfers (to and from Kenneth Kaunda International Airport - LUN) as well as local private transport around Lusaka upon request. Simply share your schedule with our front desk.',
    answerNy: 'Eeno! Ogwira ntchito athu amatha kukukonzerani mayendedwe a ku eyapoti ya Kenneth Kaunda International Airport komanso maulendo amumzinda wa Lusaka mutapempha.'
  }
];

export const FaqSection: React.FC<FaqSectionProps> = ({ lang = 'en' }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const categories = ['All', 'Check-In & Out', 'Amenities & Utilities', 'Parking & Location', 'Booking & Payments'];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const qText = lang === 'ny' && item.questionNy ? item.questionNy : item.question;
    const aText = lang === 'ny' && item.answerNy ? item.answerNy : item.answer;
    const matchesSearch = 
      qText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      aText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="w-full my-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl"
      >
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-gray-200 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-[#EE2B47]/10 text-[#EE2B47] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{lang === 'ny' ? 'Mafunso Omwe Amafunsidwa Kawirikawiri' : 'Guest Help & Assistance'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E1E1E] tracking-tight">
              {lang === 'ny' ? 'Mafunso Omwe Amafunsidwa Kawirikawiri (FAQ)' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 font-medium max-w-2xl">
              {lang === 'ny' 
                ? 'Pezani mayankho azinthu zonse zokhudza check-in, poyimitsa magalimoto, komanso zofunika panyumba.' 
                : 'Everything you need to know about stay policies, check-in, private parking, backup power, and suite amenities at A Lodge Zambia.'}
            </p>
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'ny' ? 'Fufuzani mafunso...' : 'Search questions or policies...'}
              className="w-full bg-[#FAFAFA] text-xs font-medium text-[#1E1E1E] placeholder:text-gray-400 pl-9 pr-4 py-2.5 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#EE2B47]/30 focus:border-[#EE2B47] transition-all"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-3 mb-6">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                activeCategory === cat
                  ? 'bg-[#1E1E1E] text-white shadow-md'
                  : 'bg-[#FAFAFA] text-[#475569] border border-gray-200 hover:text-[#1E1E1E] hover:bg-gray-100'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length > 0 ? (
          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const IconComp = faq.icon;
              const question = lang === 'ny' && faq.questionNy ? faq.questionNy : faq.question;
              const answer = lang === 'ny' && faq.answerNy ? faq.answerNy : faq.answer;

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen 
                      ? 'bg-white border-[#EE2B47]/40 shadow-md ring-1 ring-[#EE2B47]/20' 
                      : 'bg-[#FAFAFA] border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer transition-colors gap-3"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-[#EE2B47] text-white' : 'bg-gray-200/80 text-[#1E1E1E]'
                      }`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-sm sm:text-base font-extrabold text-[#1E1E1E] leading-snug">
                        {question}
                      </span>
                    </div>

                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-[#EE2B47]/10 text-[#EE2B47] rotate-180' : 'bg-gray-100 text-gray-500'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 border-t border-gray-100 text-xs sm:text-sm text-[#475569] leading-relaxed font-medium">
                          {answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-[#FAFAFA] rounded-2xl border border-dashed border-gray-300">
            <HelpCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-[#1E1E1E]">
              {lang === 'ny' ? 'Palibe mafunso amene apezeka' : 'No matching questions found'}
            </p>
            <p className="text-xs text-[#64748B] mt-1">
              {lang === 'ny' 
                ? 'Yesani kufufuza mawu ena kapena lankhulani ndi ogwira ntchito athu.' 
                : 'Try adjusting your search or category filter, or reach out to our concierge team directly.'}
            </p>
          </div>
        )}

        {/* BOTTOM HELP CTA BAR */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between bg-[#1E1E1E] text-white p-5 sm:p-6 lg:p-8 rounded-2xl gap-4 border border-white/10">
          <div>
            <h4 className="text-sm sm:text-base lg:text-lg font-extrabold flex items-center gap-2 text-white">
              <MessageCircle className="w-4 h-4 text-[#EE2B47]" />
              <span>{lang === 'ny' ? 'Muli ndi mafunso ena zi?' : 'Have a specific question not listed here?'}</span>
            </h4>
            <p className="text-xs text-gray-300 mt-1">
              {lang === 'ny'
                ? 'Lankhulani ndi Concierge wathu pa WhatsApp kapena foni nthawi iliyonse.'
                : 'Our 24/7 Foxdale concierge is available instant on WhatsApp or phone call.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold text-xs px-4 py-2.5 rounded-full inline-flex items-center justify-center space-x-1.5 transition-all shadow-md cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>WhatsApp Concierge</span>
            </a>

            <a
              href={`tel:${LODGE_PHONE.replace(/\s+/g, '')}`}
              className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs px-4 py-2.5 rounded-full inline-flex items-center justify-center space-x-1.5 transition-all cursor-pointer border border-white/20"
            >
              <Phone className="w-3.5 h-3.5 text-[#EE2B47]" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
