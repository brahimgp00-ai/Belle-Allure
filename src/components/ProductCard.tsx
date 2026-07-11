import { motion } from 'motion/react';
import { Product } from '../types';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import GlassCard from './GlassCard';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onViewProduct: (slug: string) => void;
  index?: number;
}

export default function ProductCard({
  product,
  onAddToCart,
  onViewProduct,
  index = 0
}: ProductCardProps) {
  const { t, getLocalized, isRtl } = useLanguage();

  const isSale = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = isSale && product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const catObj = CATEGORIES.find(c => c.id === product.category);
  const localizedCategoryName = catObj ? getLocalized(catObj, 'name') : product.category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="group relative h-full flex flex-col"
    >
      <GlassCard className="h-full flex flex-col p-4 overflow-hidden relative" hoverEffect={true}>
        
        {/* Sale Tag (Responsive to LTR/RTL) */}
        {isSale && (
          <div className={`absolute top-4 z-20 bg-ba-mauve text-white text-[10px] sm:text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm ${
            isRtl ? 'right-4 left-auto' : 'left-4 right-auto'
          }`}>
            {t('common.sale')} -{discountPercent}%
          </div>
        )}

        {/* Floating Stars Rating Tag (Responsive to LTR/RTL) */}
        {product.rating && (
          <div className={`absolute top-4 z-20 bg-white/80 backdrop-blur-sm border border-ba-ivory text-[10px] font-semibold text-ba-mocha px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
            isRtl ? 'left-4 right-auto flex-row-reverse' : 'right-4 left-auto'
          }`}>
            <Star className="w-3 h-3 fill-ba-gold text-ba-gold" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        )}

        {/* Product Image and Overlay Frame */}
        <div 
          onClick={() => onViewProduct(product.slug)}
          className="relative aspect-square overflow-hidden bg-ba-blush/20 rounded-xl mb-4 cursor-pointer"
        >
          {/* Main Product Image */}
          <img
            src={product.images[0]}
            alt={getLocalized(product, 'name')}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
          />

          {/* Secondary Hover Image (if available) */}
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${getLocalized(product, 'name')} alternate view`}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          )}

          {/* Luxury Overlay Action Panel */}
          <div className="absolute inset-0 bg-ba-mocha/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewProduct(product.slug);
              }}
              className="bg-white/90 hover:bg-ba-gold hover:text-white text-ba-mocha w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
              aria-label="Quick View"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="bg-white/90 hover:bg-ba-mocha hover:text-white text-ba-mocha w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75"
              aria-label="Add to Cart"
              title="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product Meta details */}
        <div className="flex flex-col flex-grow text-center">
          <span className="text-[10px] text-ba-gold-deep font-semibold uppercase tracking-widest mb-1 font-sans">
            {localizedCategoryName}
          </span>
          <h3 
            onClick={() => onViewProduct(product.slug)}
            className="font-serif text-base sm:text-lg font-medium text-ba-mocha mb-2 cursor-pointer hover:text-ba-gold line-clamp-1 transition-colors duration-200"
          >
            {getLocalized(product, 'name')}
          </h3>

          <div className={`mt-auto flex items-center justify-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <span className="text-sm sm:text-base font-semibold text-ba-gold font-sans">
              {product.price} {t('common.currency')}
            </span>
            {isSale && (
              <span className="text-xs text-ba-text-light/60 line-through font-light font-sans">
                {product.originalPrice} {t('common.currency')}
              </span>
            )}
          </div>
        </div>

        {/* Hover quick add button */}
        <div className="mt-4 pt-3 border-t border-ba-gold/5 opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto overflow-hidden transition-all duration-300">
          <button
            onClick={() => onAddToCart(product)}
            className={`w-full bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-wider py-2.5 px-4 rounded-full transition-colors duration-300 flex items-center justify-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{t('common.addToCart')}</span>
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
}
