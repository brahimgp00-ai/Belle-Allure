import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, Gift, Shield, ChevronRight, Plus, Minus, ArrowRight, MessageCircle } from 'lucide-react';
import { Product } from '../types';
import { CATEGORIES, REVIEWS, FAQS } from '../data/products';
import Hero3D from '../components/Hero3D';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';

interface HomeViewProps {
  onNavigate: (tab: string, slug?: string) => void;
  onAddToCart: (p: Product) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Gallery slider state for Section 5
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(2);
  const galleryPhotos = [
    'https://belleallure.ma/wp-content/uploads/2026/04/1-1-scaled.jpeg',
    'https://belleallure.ma/wp-content/uploads/2026/04/1-3-scaled.jpeg',
    'https://belleallure.ma/wp-content/uploads/2026/04/1-5.jpeg',
    'https://belleallure.ma/wp-content/uploads/2026/04/1-4-scaled.jpeg',
    'https://belleallure.ma/wp-content/uploads/2026/04/1-2-scaled.jpeg',
  ];

  const { t, getLocalized, isRtl, language } = useLanguage();

  // Helper to change gallery photos in carousel
  const nextGallery = () => {
    setActiveGalleryIndex((prev) => (prev + 1) % galleryPhotos.length);
  };
  const prevGallery = () => {
    setActiveGalleryIndex((prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length);
  };

  return (
    <div className="relative">
      
      {/* =========================================
          SECTION 1 — HERO 3D SIGNATURE
          ========================================= */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Interactive 3D Particles & Golden Ring Canvas Background */}
        <Hero3D particleCount={1500} intensity={1.1} />

        {/* DOM Overlay on top of canvas */}
        <div className={`relative z-20 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pointer-events-none ${isRtl ? 'dir-rtl' : 'dir-ltr'}`}>
          
          {/* Left Stack: Floating image card (Tall) */}
          <div className={`hidden lg:flex lg:col-span-3 flex-col gap-6 justify-center pointer-events-auto ${isRtl ? 'items-start' : 'items-end'}`}>
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative w-48 aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(122,92,80,0.12)] border border-white/80 group cursor-pointer"
              whileHover={{ scale: 1.05, translateY: -5 }}
              onClick={() => onNavigate('shop')}
            >
              <img
                src="https://belleallure.ma/wp-content/uploads/2026/04/1-3-scaled.jpeg"
                alt="Belle Allure Look 1"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ba-mocha/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="relative w-40 aspect-square rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(122,92,80,0.12)] border border-white/80 group cursor-pointer"
              whileHover={{ scale: 1.05, translateY: -5 }}
              onClick={() => onNavigate('shop')}
            >
              <img
                src="https://belleallure.ma/wp-content/uploads/2026/04/1-5.jpeg"
                alt="Belle Allure Look 2"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ba-mocha/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </div>

          {/* Center Column: The Royal Medallion */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center text-center pointer-events-auto">
            
            {/* The Gold Cartier-style Medallion Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: 'spring', damping: 15 }}
              className="relative w-[300px] sm:w-[380px] md:w-[420px] aspect-square rounded-full border-2 border-ba-gold bg-gradient-to-br from-white/70 to-ba-ivory/50 backdrop-blur-md p-8 sm:p-12 flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(122,92,80,0.12)]"
            >
              {/* 4 Gold Screws (Cartier-style details) */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-ba-gold border border-ba-gold-deep" />
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-ba-gold border border-ba-gold-deep" />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-ba-gold border border-ba-gold-deep" />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-ba-gold border border-ba-gold-deep" />

              {/* Medallion Content */}
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-ba-mocha font-semibold mb-2 sm:mb-4">
                {t('hero.badge')}
              </span>

              <h1 className="font-serif leading-none flex flex-col items-center justify-center">
                <span className="text-4xl sm:text-5xl md:text-6xl text-ba-mocha font-medium tracking-wide">
                  Belle
                </span>
                <span className="text-5xl sm:text-6xl md:text-7xl font-bold italic bg-clip-text text-transparent bg-gradient-to-b from-ba-gold-light via-ba-gold to-ba-gold-deep drop-shadow-sm mt-1">
                  Allure
                </span>
              </h1>

              {/* Golden divider line */}
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-ba-gold to-transparent my-4 sm:my-6" />

              <p className="text-xs sm:text-sm font-light text-ba-text-light max-w-xs leading-relaxed">
                {t('hero.description')}
              </p>

              {/* CTA button inside Medallion */}
              <button
                onClick={() => onNavigate('shop')}
                className={`mt-6 sm:mt-8 bg-ba-mocha hover:bg-ba-gold text-white text-[10px] sm:text-xs font-semibold uppercase tracking-widest py-3.5 px-6 rounded-full transition-all duration-300 shadow-md hover:scale-105 hover:shadow-lg flex items-center gap-2 group ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <span>{t('hero.explore')}</span>
                <ArrowRight className={`w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
              </button>

            </motion.div>

            {/* Floating Quick Categories Row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12 flex flex-wrap justify-center gap-2.5 max-w-lg"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onNavigate('shop')}
                  className="px-4 py-2 rounded-full border border-ba-gold/25 text-xs text-ba-mocha bg-white/40 backdrop-blur-sm hover:bg-ba-gold hover:text-white hover:border-ba-gold transition-all duration-300 font-medium"
                >
                  {getLocalized(cat, 'name')}
                </button>
              ))}
            </motion.div>

          </div>

          {/* Right Stack: Floating image card (Tall) */}
          <div className={`hidden lg:flex lg:col-span-3 flex-col gap-6 justify-center pointer-events-auto ${isRtl ? 'items-end' : 'items-start'}`}>
            <motion.div
              initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="relative w-40 aspect-square rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(122,92,80,0.12)] border border-white/80 group cursor-pointer"
              whileHover={{ scale: 1.05, translateY: -5 }}
              onClick={() => onNavigate('shop')}
            >
              <img
                src="https://belleallure.ma/wp-content/uploads/2026/04/1-4-scaled.jpeg"
                alt="Belle Allure Look 3"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ba-mocha/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="relative w-48 aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(122,92,80,0.12)] border border-white/80 group cursor-pointer"
              whileHover={{ scale: 1.05, translateY: -5 }}
              onClick={() => onNavigate('shop')}
            >
              <img
                src="https://belleallure.ma/wp-content/uploads/2026/04/1-2-scaled.jpeg"
                alt="Belle Allure Look 4"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ba-mocha/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </div>

        </div>

        {/* Ambient Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-ba-ivory to-transparent pointer-events-none z-10" />
      </section>

      {/* =========================================
          SECTION 2 — CATEGORIES (World Gallery Grid)
          ========================================= */}
      <section className="py-24 px-6 sm:px-12 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t('ourStory.eyebrow')}
          title={t('home.categoriesTitle')}
          description={t('home.categoriesSub')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => onNavigate('shop')}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border border-white/40 cursor-pointer"
            >
              {/* Category Image */}
              <img
                src={cat.image}
                alt={getLocalized(cat, 'name')}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay with details */}
              <div className={`absolute inset-0 bg-gradient-to-t from-ba-mocha/80 via-ba-mocha/20 to-transparent flex flex-col justify-end p-6 ${isRtl ? 'text-right items-end' : 'text-left items-start'}`}>
                <span className="text-[10px] uppercase tracking-widest text-ba-gold-light font-medium mb-1">
                  {t('common.viewProduct').split(' ')[0]}
                </span>
                <h3 className="font-serif text-xl text-white font-medium mb-1 group-hover:text-ba-gold-light transition-colors">
                  {getLocalized(cat, 'name')}
                </h3>
                <div className={`flex items-center gap-1.5 text-xs text-white/70 group-hover:text-white transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <span>{t('hero.explore').split(' ')[0]}</span>
                  <ChevronRight className={`w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =========================================
          SECTION 3 — THE BELLE ALLURE PROMISE
          ========================================= */}
      <section className="py-24 bg-ba-blush/10 border-y border-ba-gold/5 relative overflow-hidden">
        {/* Decorative backdrop shapes */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-ba-blush/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-ba-gold/5 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
          <SectionHeading
            eyebrow={t('ourStory.eyebrow')}
            title={t('home.whyChooseTitle')}
            description={t('home.whyChooseSub')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Benefit 1 */}
            <GlassCard hoverEffect={true} className="flex flex-col items-center text-center p-8">
              <div className="w-12 h-12 rounded-full bg-ba-gold/10 flex items-center justify-center mb-6 border border-ba-gold/20 text-ba-gold">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-medium text-ba-mocha mb-3">
                {t('home.features.packaging')}
              </h3>
              <p className="text-xs text-ba-text-light font-light leading-relaxed">
                {t('home.features.packagingDesc')}
              </p>
            </GlassCard>

            {/* Benefit 2 */}
            <GlassCard hoverEffect={true} className="flex flex-col items-center text-center p-8">
              <div className="w-12 h-12 rounded-full bg-ba-gold/10 flex items-center justify-center mb-6 border border-ba-gold/20 text-ba-gold">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-medium text-ba-mocha mb-3">
                {t('home.features.quality')}
              </h3>
              <p className="text-xs text-ba-text-light font-light leading-relaxed">
                {t('home.features.qualityDesc')}
              </p>
            </GlassCard>

            {/* Benefit 3 */}
            <GlassCard hoverEffect={true} className="flex flex-col items-center text-center p-8">
              <div className="w-12 h-12 rounded-full bg-ba-gold/10 flex items-center justify-center mb-6 border border-ba-gold/20 text-ba-gold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-medium text-ba-mocha mb-3">
                {t('ourStory.subtitle')}
              </h3>
              <p className="text-xs text-ba-text-light font-light leading-relaxed">
                {t('ourStory.narrative').split('.')[0]}
              </p>
            </GlassCard>

            {/* Benefit 4 */}
            <GlassCard hoverEffect={true} className="flex flex-col items-center text-center p-8">
              <div className="w-12 h-12 rounded-full bg-ba-gold/10 flex items-center justify-center mb-6 border border-ba-gold/20 text-ba-gold">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-medium text-ba-mocha mb-3">
                {t('home.features.delivery')}
              </h3>
              <p className="text-xs text-ba-text-light font-light leading-relaxed">
                {t('home.features.deliveryDesc')}
              </p>
            </GlassCard>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4 — WORDS OF LOVE (Testimonials)
          ========================================= */}
      <section className="py-24 px-6 sm:px-12 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow={t('ourStory.eyebrow')}
          title={t('home.reviewsTitle')}
          description={t('home.reviewsSub')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => {
            const isFeatured = idx === 0 || idx === 2; // Make some columns visually unique
            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="h-full"
              >
                <GlassCard 
                  className={`h-full flex flex-col justify-between p-8 relative ${isRtl ? 'text-right' : 'text-left'} ${
                    isFeatured ? 'border-t-2 border-t-ba-gold' : ''
                  }`}
                  hoverEffect={true}
                >
                  <div>
                    {/* Stars bar */}
                    <div className={`flex items-center gap-1 text-ba-gold mb-4 ${isRtl ? 'justify-end' : 'justify-start'}`}>
                      {Array.from({ length: review.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    
                    {/* Comment */}
                    <p className="font-serif italic text-ba-mocha text-base sm:text-lg mb-6 leading-relaxed">
                      "{getLocalized(review, 'comment')}"
                    </p>
                  </div>

                  {/* Client Info */}
                  <div className={`flex items-center justify-between border-t border-ba-gold/10 pt-4 mt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="font-sans text-xs uppercase tracking-widest font-semibold text-ba-mocha font-sans">
                      {review.name}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-ba-gold font-medium bg-ba-gold/5 px-2.5 py-1 rounded-full">
                      {getLocalized(review, 'tag')}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================
          SECTION 5 — INSIDE BELLE ALLURE (Interactive Carousel)
          ========================================= */}
      <section className="py-24 bg-[#FAF4F0] border-y border-ba-gold/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <SectionHeading
            eyebrow={t('ourStory.eyebrow')}
            title={t('ourStory.title')}
            description={t('ourStory.description')}
          />

          {/* Interactive Slider */}
          <div className="relative mt-12 flex flex-col items-center">
            <div className="w-full max-w-4xl overflow-hidden rounded-3xl shadow-xl aspect-[16/9] relative border border-white/60 bg-ba-ivory group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeGalleryIndex}
                  src={galleryPhotos[activeGalleryIndex]}
                  alt="Boutique Atmosphere Photo"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Slider overlay shadow */}
              <div className="absolute inset-0 bg-gradient-to-t from-ba-mocha/40 via-transparent to-transparent" />

              {/* Simple gold badge details */}
              <div className={`absolute bottom-6 z-10 text-white ${isRtl ? 'right-6 text-right' : 'left-6 text-left'}`}>
                <span className="text-[10px] uppercase tracking-[0.3em] text-ba-gold-light font-medium block mb-1">
                  {t('ourStory.eyebrow')}
                </span>
                <span className="font-serif text-lg">
                  {t('ourStory.subtitle')} ({activeGalleryIndex + 1} / {galleryPhotos.length})
                </span>
              </div>

              {/* Interactive Left/Right Triggers */}
              <button
                onClick={prevGallery}
                className={`absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-ba-gold text-ba-mocha hover:text-white flex items-center justify-center shadow-md transition-colors backdrop-blur-sm ${isRtl ? 'right-4' : 'left-4'}`}
                aria-label="Previous Image"
              >
                <ChevronRight className={`w-5 h-5 ${isRtl ? '' : 'rotate-180'}`} />
              </button>
              <button
                onClick={nextGallery}
                className={`absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-ba-gold text-ba-mocha hover:text-white flex items-center justify-center shadow-md transition-colors backdrop-blur-sm ${isRtl ? 'left-4' : 'right-4'}`}
                aria-label="Next Image"
              >
                <ChevronRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Bottom dots */}
            <div className="flex gap-2.5 mt-6">
              {galleryPhotos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveGalleryIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === activeGalleryIndex ? 'w-6 bg-ba-gold' : 'bg-ba-gold/20'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => onNavigate('shop')}
              className="mt-10 bg-transparent hover:bg-ba-mocha text-ba-mocha hover:text-white border border-ba-mocha/30 text-xs font-semibold uppercase tracking-widest py-3 px-8 rounded-full transition-all duration-300 hover:scale-105"
            >
              {t('ourStory.ctaButton')}
            </button>
          </div>

        </div>
      </section>

      {/* =========================================
          SECTION 6 — FAQ (Animate Accordion)
          ========================================= */}
      <section className="py-24 px-6 sm:px-12 max-w-4xl mx-auto">
        <SectionHeading
          eyebrow={t('ourStory.eyebrow')}
          title={t('home.faqTitle')}
          description={t('home.faqSub')}
        />

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <motion.div
                key={index}
                initial={false}
                className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-ba-gold/40 bg-white/50' : 'border-ba-gold/10 bg-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className={`w-full flex items-center justify-between p-5 text-ba-mocha font-medium focus:outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                >
                  <span className={`font-serif text-base sm:text-lg flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="text-xs text-ba-gold/60 font-sans">0{index + 1}</span>
                    <span>{getLocalized(faq, 'question')}</span>
                  </span>
                  <div className="shrink-0 text-ba-gold">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className={`p-5 pt-0 border-t border-ba-gold/5 text-sm font-light text-ba-text-light leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
                        {getLocalized(faq, 'answer')}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================
          SECTION 7 — FINAL CTA
          ========================================= */}
      <section className="relative py-28 overflow-hidden bg-gradient-to-b from-[#FAF6F2] to-ba-blush/30 border-t border-ba-gold/5">
        
        {/* Animated thin gold ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] aspect-square rounded-full border border-ba-gold/10 pointer-events-none animate-[spin_50s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[560px] aspect-square rounded-full border border-dashed border-ba-gold/10 pointer-events-none animate-[spin_35s_linear_infinite_reverse]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 space-y-6">
          <span className="text-xs uppercase tracking-[0.3em] text-ba-mocha font-semibold">
            {t('navbar.premiumModest')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ba-mocha font-medium max-w-2xl mx-auto leading-tight">
            {t('ourStory.ctaTitle')}
          </h2>
          <p className="text-sm font-light text-ba-text-light max-w-lg mx-auto">
            {t('ourStory.ctaDesc')}
          </p>

          <div className={`pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={() => onNavigate('shop')}
              className="w-full sm:w-auto bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-3.5 px-8 rounded-full transition-all duration-300 shadow-md hover:scale-105"
            >
              {t('ourStory.ctaButton')}
            </button>
            <a
              href="https://wa.me/212600000000"
              target="_blank"
              rel="noreferrer"
              className={`w-full sm:w-auto bg-white/80 hover:bg-ba-blush/40 border border-ba-gold/30 text-ba-mocha text-xs font-semibold uppercase tracking-widest py-3.5 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}
            >
              <MessageCircle className="w-4 h-4 text-green-500 fill-green-500" />
              <span>{t('hero.whatsapp')}</span>
            </a>
          </div>
        </div>

      </section>

    </div>
  );
}
