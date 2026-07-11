import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { CartItem, Product } from './types';

// Import Views
import HomeView from './views/HomeView';
import ShopView from './views/ShopView';
import ProductDetailView from './views/ProductDetailView';
import CartView from './views/CartView';
import CheckoutView from './views/CheckoutView';
import OurStoryView from './views/OurStoryView';
import ContactView from './views/ContactView';

// Import Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import Language Context
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { t, getLocalized, isRtl } = useLanguage();

  // Navigation Tab states
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);

  // Shopping Cart state
  const [cart, setCart] = useState<CartItem[]>([]);

  // Premium Toast Notification state
  const [toast, setToast] = useState<{ productName: string; id: number } | null>(null);

  // 1. Load initial cart from LocalStorage on mount
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('ba_cart_v1');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (e) {
      console.error('Error loading cart state:', e);
    }
  }, []);

  // 2. Save cart to LocalStorage when changed
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('ba_cart_v1', JSON.stringify(newCart));
    } catch (e) {
      console.error('Error saving cart state:', e);
    }
  };

  // Automatically clear active toast after 4 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast(null);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Navigations dispatcher (always resets window scroll position)
  const handleNavigate = (tab: string, slug?: string) => {
    if (slug) {
      setSelectedProductSlug(slug);
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add Item to cart
  const handleAddToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    let updatedCart = [...cart];

    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart.push({ product, quantity: 1 });
    }

    saveCart(updatedCart);
    
    // Custom luxury toast feedback notification instead of raw browser alert
    setToast({
      productName: getLocalized(product, 'name'),
      id: Date.now()
    });
  };

  // Stepper quantity update
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    const updatedCart = cart.map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCart(updatedCart);
  };

  // Delete item from cart
  const handleRemoveItem = (productId: string) => {
    const updatedCart = cart.filter((item) => item.product.id !== productId);
    saveCart(updatedCart);
  };

  // Clear entire cart
  const handleClearCart = () => {
    saveCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Render Page dispatcher
  const renderView = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onAddToCart={handleAddToCart} 
          />
        );
      case 'shop':
        return (
          <ShopView
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            initialCategory={selectedProductSlug || 'all'}
          />
        );
      case 'product':
        return (
          <ProductDetailView
            slug={selectedProductSlug || ''}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        );
      case 'cart':
        return (
          <CartView
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onNavigate={handleNavigate}
          />
        );
      case 'checkout':
        return (
          <CheckoutView
            cart={cart}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
          />
        );
      case 'our-story':
        return <OurStoryView onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onAddToCart={handleAddToCart} 
          />
        );
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-ba-ivory text-ba-text antialiased">
      
      {/* Dynamic Floating Navigation Bar */}
      <Navbar 
        currentTab={currentTab} 
        onNavigate={handleNavigate} 
        cartCount={cartCount} 
      />

      {/* Main Core Router View Wrapper */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab + (selectedProductSlug || '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating High-Impact Direct WhatsApp Assistance Icon */}
      <a
        href="https://wa.me/212600000000"
        target="_blank"
        rel="noreferrer"
        className={`fixed bottom-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-[0_8px_32px_rgba(34,197,94,0.35)] transition-all duration-300 hover:scale-110 flex items-center justify-center group ${
          isRtl ? 'left-6' : 'right-6'
        }`}
        aria-label="Direct WhatsApp Assistance"
        title="Direct WhatsApp assistance"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        
        {/* Hover Slideout Label */}
        <span className={`max-w-0 overflow-hidden group-hover:max-w-xs text-xs font-semibold uppercase tracking-wider transition-all duration-300 ease-out whitespace-nowrap ${
          isRtl ? 'group-hover:mr-2' : 'group-hover:ml-2'
        }`}>
          {t('navbar.assistance')} WhatsApp
        </span>
      </a>

      {/* Premium custom Toast notification popup */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className={`fixed bottom-24 z-50 max-w-sm w-full px-6 ${isRtl ? 'left-0 right-auto' : 'right-0 left-auto'}`}
          >
            <div className={`bg-white/95 backdrop-blur-md border border-ba-gold/20 text-ba-mocha p-4 rounded-2xl shadow-xl flex items-center gap-3.5 ${
              isRtl ? 'flex-row-reverse text-right' : 'text-left'
            }`}>
              <div className="w-10 h-10 rounded-full bg-ba-gold/10 flex items-center justify-center text-ba-gold shrink-0">
                <ShoppingBag className="w-5 h-5 text-ba-gold" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-ba-mocha">{t('common.addedToCart')}</h4>
                <p className="text-xs text-ba-text-light font-light leading-snug mt-0.5">
                  <span className="font-serif italic font-medium text-ba-mocha">"{toast.productName}"</span> {t('common.addedSuccess')}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elegant Boutique Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
