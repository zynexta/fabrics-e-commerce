import { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';
import { useStore } from '../../context/StoreContext';

export default function HeroSection() {
  const { liveHomepage } = useStore();
  const slides = useMemo(() => {
    const activeBanners = (liveHomepage?.banners || []).filter((b) => b?.isActive !== false);
    if (activeBanners.length > 0) {
      return activeBanners.map((b) => ({
        id: b._id || b.title,
        eyebrow: b.eyebrow || '',
        heading: b.heading || b.title || '',
        subheading: b.subheading || '',
        description: b.description || '',
        ctaLabel: b.ctaLabel || 'Explore Collections',
        ctaLink: b.ctaLink || '/collections/all',
        image: b.desktopImage?.url || '/images/hero-silk.jpg',
        mobileImage: b.mobileImage?.url || b.desktopImage?.url || '/images/hero-silk.jpg',
        desktopPosition: b.desktopPosition || 'object-center',
        mobilePosition: b.mobilePosition || 'object-center',
        alt: b.heading || b.title || 'Featured collection banner',
      }));
    }
    return siteConfig.heroSlides;
  }, [liveHomepage]);
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((c) => (c + 1) % slides.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const slide = slides[current];

  return (
    <section
      aria-label="Featured Textile Collections"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[64vh] min-h-[430px] max-h-[580px] md:h-[76vh] md:min-h-[520px] md:max-h-[860px] overflow-hidden bg-[#E4D7C5]"
    >
      {/* Crossfade Slide Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={slide.mobileImage || slide.image} />
            <img
              src={slide.image}
              alt={slide.alt}
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </picture>
          {/* Subtle editorial scrim only on bottom-left for clean legibility without darkening the textile */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#292622]/55 via-[#292622]/15 to-transparent md:bg-gradient-to-r md:from-[#292622]/55 md:via-[#292622]/20 md:to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Editorial Text Overlay */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-end pb-14 sm:pb-16 md:justify-center md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-[#FCFAF7]"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#E9DFD1] mb-3 font-medium">
              {slide.eyebrow}
            </p>
            <h1 className="font-serif text-[28px] sm:text-5xl lg:text-[56px] leading-[1.1] tracking-[0.02em] font-normal mb-2.5 md:mb-3">
              {slide.heading}
            </h1>
            <p className="font-serif italic text-base sm:text-2xl text-[#E9DFD1] mb-2.5 md:mb-3">
              {slide.subheading}
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-[#FCFAF7]/85 max-w-md mb-5 md:mb-7">
              {slide.description}
            </p>
            <Link
              to={slide.ctaLink}
              className="inline-flex items-center gap-3 px-6 py-3 min-h-[44px] md:px-7 md:py-3.5 bg-[#651728] text-[#FCFAF7] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#48101D] active:scale-[0.98] transition-all shadow-[0_8px_24px_rgba(72,16,29,0.28)]"
            >
              {slide.ctaLabel}
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal Carousel Controls */}
      <div className="absolute bottom-6 left-5 right-5 sm:left-8 sm:right-8 lg:left-12 lg:right-12 z-20 max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="py-3 -my-3 px-0.5 flex items-center"
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  current === idx ? 'w-10 bg-[#F8F5EF]' : 'w-5 bg-[#F8F5EF]/45 hover:bg-[#F8F5EF]/75'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="p-2 border border-[#F8F5EF]/35 text-[#F8F5EF] hover:bg-[#F8F5EF] hover:text-[#282521] transition-colors"
          >
            <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="p-2 border border-[#F8F5EF]/35 text-[#F8F5EF] hover:bg-[#F8F5EF] hover:text-[#282521] transition-colors"
          >
            <ChevronRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
