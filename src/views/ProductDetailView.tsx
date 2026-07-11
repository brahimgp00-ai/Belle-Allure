import { useState, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Star, ShieldCheck, Truck, RotateCcw, ChevronLeft, Heart } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import { useLanguage } from '../context/LanguageContext';

interface ProductDetailViewProps {
  slug: string;
  onNavigate: (tab: string, slug?: string) => void;
  onAddToCart: (p: Product) => void;
}

export default function ProductDetailView({ slug, onNavigate, onAddToCart }: ProductDetailViewProps) {
  const { t, getLocalized, isRtl } = useLanguage();

  // Find current product in static database
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="pt-32 text-center py-20">
        <h2 className="font-serif text-2xl text-ba-mocha font-medium mb-3">{t('shop.noProducts')}</h2>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-3 px-6 rounded-full transition-all duration-300"
        >
          {t('shop.sortDefault')}
        </button>
      </div>
    );
  }

  // Active image selector state
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Hover zoom coordinates states
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', transformOrigin: 'center' });
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse move handler to implement "Zoom on Hover"
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      display: 'block',
      transformOrigin: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      display: 'none',
      transformOrigin: 'center'
    });
  };

  // Find related products in the same category
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  // If no related products, pick any 3 random ones
  const fallbackedRelated = relatedProducts.length > 0 
    ? relatedProducts 
    : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const isSale = product.originalPrice && product.originalPrice > product.price;

  const catObj = CATEGORIES.find(c => c.id === product.category);
  const localizedCategoryName = catObj ? getLocalized(catObj, 'name') : product.category;

  const productDetailsList = getLocalized(product, 'details') || [];

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-6 sm:px-12">
      
      {/* Return link */}
      <button
        onClick={() => onNavigate('shop')}
        className={`mb-8 flex items-center gap-2 text-xs font-semibold text-ba-text-light hover:text-ba-gold uppercase tracking-wider transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
      >
        <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
        <span>{t('shop.sortDefault')}</span>
      </button>

      {/* Main Grid: Gallery + Details */}
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${isRtl ? 'dir-rtl' : 'dir-ltr'}`}>
        
        {/* =========================================
            GALLERY VIEWS (Column 1-6)
            ========================================= */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Main Large Image frame with zoom lens */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-ba-blush/20 border border-white/60 shadow-md cursor-zoom-in"
          >
            {/* Base Image */}
            <img
              src={product.images[activeImageIndex]}
              alt={getLocalized(product, 'name')}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />

            {/* Hover Zoom Overlay Image */}
            <div
              style={{
                backgroundImage: `url(${product.images[activeImageIndex]})`,
                backgroundPosition: 'center',
                backgroundSize: '200%',
                backgroundRepeat: 'no-repeat',
                ...zoomStyle
              }}
              className="absolute inset-0 pointer-events-none transition-shadow"
            />

            {/* Sale Label */}
            {isSale && (
              <div className={`absolute top-4 bg-ba-mauve text-white text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full ${
                isRtl ? 'right-4 left-auto' : 'left-4 right-auto'
              }`}>
                {t('common.sale')}!
              </div>
            )}
          </div>

          {/* Gallery Thumbnails row */}
          {product.images.length > 1 && (
            <div className={`flex gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 aspect-square rounded-xl overflow-hidden border-2 bg-ba-blush/10 transition-all ${
                    idx === activeImageIndex ? 'border-ba-gold shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${getLocalized(product, 'name')} alternate view ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* =========================================
            PRODUCT INFO & SPECIFICATIONS (Column 7-12)
            ========================================= */}
        <div className={`lg:col-span-6 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
          
          {/* Header titles */}
          <div className="space-y-2">
            <span className="text-xs text-ba-gold-deep font-semibold uppercase tracking-widest block font-sans">
              {t('footer.explore')}: {localizedCategoryName}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ba-mocha leading-tight">
              {getLocalized(product, 'name')}
            </h1>
            
            {/* Stars & comments total */}
            {product.rating && (
              <div className={`flex items-center gap-2 text-xs font-medium text-ba-text-light ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className={`flex items-center text-ba-gold ${isRtl ? 'flex-row-reverse' : ''}`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`} 
                    />
                  ))}
                </div>
                <span>{product.rating.toFixed(1)} / 5.0 ({t('home.reviewsTitle').split(' ')[0]})</span>
              </div>
            )}
          </div>

          {/* Pricing bar */}
          <div className={`flex items-baseline gap-4 py-3 border-y border-ba-gold/10 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <span className="text-2xl sm:text-3xl font-bold text-ba-gold font-sans">
              {product.price} {t('common.currency')}
            </span>
            {isSale && (
              <span className="text-sm sm:text-base text-ba-text-light/50 line-through font-light font-sans">
                {product.originalPrice} {t('common.currency')}
              </span>
            )}
            <span className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold bg-ba-gold/10 text-ba-gold-deep px-3 py-1 rounded-full">
              {t('checkout.sub')}
            </span>
          </div>

          {/* Product description paragraph */}
          <div className="space-y-4 text-sm font-light text-ba-text-light leading-relaxed">
            <p>{getLocalized(product, 'description')}</p>
          </div>

          {/* Add to Cart form block */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch gap-4">
            <button
              onClick={() => onAddToCart(product)}
              className={`flex-grow bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-4 px-8 rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('common.addToCart')}</span>
            </button>
          </div>

          {/* Bullet specifications lists */}
          {productDetailsList.length > 0 && (
            <div className="space-y-3 pt-6 border-t border-ba-gold/10">
              <h4 className="font-serif text-base font-semibold text-ba-mocha uppercase tracking-wider">
                {t('home.whyChooseTitle').split(' ')[0]}
              </h4>
              <ul className={`space-y-2 text-xs text-ba-text-light font-light list-disc list-inside ${isRtl ? 'text-right list-none pr-2' : 'text-left'}`}>
                {productDetailsList.map((detail: string, idx: number) => (
                  <li key={idx} className="leading-relaxed">
                    {isRtl && <span className="text-ba-gold me-1.5">•</span>}
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Luxury benefits seals */}
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-ba-gold/10 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`flex items-center gap-3 text-xs text-ba-mocha font-medium ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-ba-gold/10 flex items-center justify-center text-ba-gold shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span>{t('home.features.quality')}</span>
            </div>
            <div className={`flex items-center gap-3 text-xs text-ba-mocha font-medium ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-ba-gold/10 flex items-center justify-center text-ba-gold shrink-0">
                <Truck className="w-4 h-4" />
              </div>
              <span>{t('home.features.delivery')}</span>
            </div>
            <div className={`flex items-center gap-3 text-xs text-ba-mocha font-medium ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-ba-gold/10 flex items-center justify-center text-ba-gold shrink-0">
                <RotateCcw className="w-4 h-4" />
              </div>
              <span>{t('contact.subjects.order')}</span>
            </div>
          </div>

        </div>

      </div>

      {/* =========================================
          "YOU MAY ALSO LIKE" RELATED PRODUCTS
          ========================================= */}
      <section className="mt-28">
        <SectionHeading
          eyebrow={t('ourStory.eyebrow')}
          title={t('home.categoriesTitle')}
          description={t('home.categoriesSub')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {fallbackedRelated.map((p, idx) => (
            <div key={p.id}>
              <ProductCard
                product={p}
                index={idx}
                onAddToCart={onAddToCart}
                onViewProduct={(s) => onNavigate('product', s)}
              />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
