import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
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

export default function App() {
  // Navigation Tab states
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);

  // Shopping Cart state
  const [cart, setCart] = useState<CartItem[]>([]);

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
    
    // Quick luxury feedback notification
    alert(`"${product.name}" a été ajouté à votre panier avec succès !`);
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
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-[0_8px_32px_rgba(34,197,94,0.35)] transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Direct WhatsApp Assistance"
        title="Direct WhatsApp assistance"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        
        {/* Hover Slideout Label */}
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ease-out whitespace-nowrap">
          Assistance WhatsApp
        </span>
      </a>

      {/* Elegant Boutique Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
