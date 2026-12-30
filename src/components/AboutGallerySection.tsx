import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Maximize2, Images, ChevronLeft, ChevronRight } from 'lucide-react';

export const ABOUT_GALLERY_IMAGES = [
  {
    id: 1,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785653175/Professional_photo_editing_real___202608020729_qprijf.jpg',
    title: 'Sanctuary Exterior & Courtyard',
    caption: 'Quiet residential grounds in Foxdale, Lusaka',
    category: 'Architecture'
  },
  {
    id: 2,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785653152/Professional_photo_editing_real___202608020734_mjbg9s.jpg',
    title: 'Executive Living Space',
    caption: 'Modern furnishings & plush lounging comfort',
    category: 'Interiors'
  },
  {
    id: 3,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785653121/Professional_photo_editing_real___202608020738_fktes9.jpg',
    title: 'Restful Bedroom Retreat',
    caption: 'Custom king bedding and high thread-count linens',
    category: 'Suites'
  },
  {
    id: 4,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785652878/Professional_photo_editing_real___202608020811_xxmnzd.jpg',
    title: 'Refined Work & Living Desk',
    caption: 'Ergonomic workspace for corporate guests',
    category: 'Workspace'
  },
  {
    id: 5,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785652970/Professional_photo_editing_real___202608020803_ghvwlb.jpg',
    title: 'Private In-Suite Kitchenette',
    caption: 'Self-catering amenities and dining conveniences',
    category: 'Amenities'
  },
  {
    id: 6,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785652935/Professional_photo_editing_real___202608020806_ekgugc.jpg',
    title: 'Rainfall Shower & Bathroom',
    caption: 'Sparkling clean en-suite with instant hot water',
    category: 'En-Suite'
  },
  {
    id: 7,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785652838/Professional_photo_editing_real___202608020814_kvqtfv.jpg',
    title: 'Garden Veranda & Outdoor Seating',
    caption: 'Shaded lounge area for morning coffee & relaxation',
    category: 'Outdoors'
  },
  {
    id: 8,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785652801/Professional_photo_editing_real___202608020817_vlqe9c.jpg',
    title: 'Evening Ambiance & Dusk Illumination',
    caption: 'Warm ambient lighting and secure perimeter',
    category: 'Atmosphere'
  },
  {
    id: 9,
    url: 'https://res.cloudinary.com/ewsuif8l/image/upload/v1785652773/Professional_photo_editing_real___202608020817_1_qx8znv.jpg',
    title: 'Hospitality Reception & Lounge',
    caption: 'Welcoming front desk & concierge assistance',
    category: 'Lobby'
  }
];

export const AboutGallerySection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleNext = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % ABOUT_GALLERY_IMAGES.length);
  };

  const handlePrev = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + ABOUT_GALLERY_IMAGES.length) % ABOUT_GALLERY_IMAGES.length);
  };

  useEffect(() => {
    if (selectedIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % ABOUT_GALLERY_IMAGES.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => (prev === null ? null : (prev - 1 + ABOUT_GALLERY_IMAGES.length) % ABOUT_GALLERY_IMAGES.length));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIdx]);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-8 sm:my-12" id="about-gallery">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100 space-y-8"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#1E1E1E] uppercase tracking-widest bg-[#F8FAFC] px-3.5 py-1.5 rounded-full border border-gray-200">
              <Camera className="w-4 h-4 text-[#EE2B47]" />
              <span>Property Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1E1E1E] tracking-tight">
              About & Property Gallery
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#64748B] font-medium leading-relaxed">
              Explore the quiet elegance, executive interiors, and serene surroundings of A Lodge Zambia in Foxdale, Lusaka.
            </p>
          </div>

          <div className="shrink-0 flex items-center space-x-2 text-xs text-[#64748B] font-bold">
            <Images className="w-4 h-4 text-[#EE2B47]" />
            <span>9 Editorial Views</span>
          </div>
        </div>

        {/* 9-Image Responsive Bento / Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ABOUT_GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              onClick={() => setSelectedIdx(idx)}
              className="group relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden border border-gray-200/90 shadow-sm hover:shadow-lg transition-all cursor-pointer bg-[#FAFAFA]"
            >
              <img
                src={img.url}
                alt={img.title}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-95" />

              <div className="absolute top-3.5 left-3.5 z-10">
                <span className="bg-white/95 backdrop-blur-md text-[#18181B] text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-xs tracking-wider border border-white/40">
                  {img.category}
                </span>
              </div>

              <div className="absolute top-3.5 right-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/40">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white z-10">
                <h3 className="font-extrabold text-base sm:text-lg text-white group-hover:text-amber-200 transition-colors leading-tight">
                  {img.title}
                </h3>
                <p className="text-xs text-gray-200 mt-1 font-medium line-clamp-1">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedIdx(null)}
          >
            <div
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedIdx(null)}
                aria-label="Close lightbox"
                className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-all cursor-pointer z-50"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev button */}
              <button
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all cursor-pointer z-50"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next button */}
              <button
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all cursor-pointer z-50"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image display */}
              <div className="rounded-2xl overflow-hidden max-h-[75vh] border border-white/20 shadow-2xl">
                <img
                  src={ABOUT_GALLERY_IMAGES[selectedIdx].url}
                  alt={ABOUT_GALLERY_IMAGES[selectedIdx].title}
                  className="w-full h-full object-contain max-h-[75vh]"
                />
              </div>

              {/* Caption */}
              <div className="mt-4 text-center text-white space-y-1">
                <h3 className="text-xl font-bold">
                  {ABOUT_GALLERY_IMAGES[selectedIdx].title}
                </h3>
                <p className="text-sm text-gray-300">
                  {ABOUT_GALLERY_IMAGES[selectedIdx].caption} ({selectedIdx + 1} / {ABOUT_GALLERY_IMAGES.length})
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
