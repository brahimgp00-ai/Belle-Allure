import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Heart, HelpCircle, PhoneCall, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string, slug?: string) => void;
  cartCount: number;
}

export default function Navbar({ currentTab, onNavigate, cartCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Boutique' },
    { id: 'our-story', label: 'Our Story' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 px-4 sm:px-8 bg-white/75 backdrop-blur-md border-b border-ba-gold/10 shadow-sm'
            : 'py-5 px-6 sm:px-12 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-ba-mocha hover:text-ba-gold transition-colors duration-200"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Left: Navigation links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-medium">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`relative py-2 text-ba-mocha hover:text-ba-gold transition-colors duration-300 ${
                  currentTab === link.id ? 'text-ba-gold font-semibold' : ''
                }`}
              >
                {link.label}
                {currentTab === link.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-ba-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Center: Brand Identity Logo */}
          <div 
            onClick={() => onNavigate('home')}
            className="flex flex-col items-center cursor-pointer select-none"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-wide font-medium text-ba-mocha">
              Belle <span className="italic font-bold text-ba-gold">Allure</span>
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.45em] text-ba-text-light/80 -mt-1 font-sans">
              Boutique Paris - Maroc
            </span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => onNavigate('contact')}
              className="hidden sm:flex items-center gap-1.5 text-xs text-ba-text-light hover:text-ba-gold transition-colors duration-200 uppercase tracking-widest"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Assistance</span>
            </button>
            
            {/* Dynamic Interactive Shopping Cart Icon */}
            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 text-ba-mocha hover:text-ba-gold transition-colors duration-200"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-ba-gold text-white font-sans text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Navigation (Side Menu) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Background Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-ba-mocha/40 backdrop-blur-sm z-50"
            />

            {/* Main Menu Panel Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-ba-ivory p-6 shadow-2xl z-50 flex flex-col justify-between border-r border-ba-gold/15"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex items-center justify-between pb-6 border-b border-ba-gold/10">
                  <div className="flex flex-col">
                    <span className="font-serif text-xl tracking-wide font-medium text-ba-mocha">
                      Belle <span className="italic font-bold text-ba-gold">Allure</span>
                    </span>
                    <span className="text-[7px] uppercase tracking-[0.3em] text-ba-text-light">
                      Modest Luxury
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 text-ba-mocha hover:text-ba-gold transition-colors duration-200"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Navigation links list */}
                <div className="mt-8 flex flex-col gap-5 text-sm uppercase tracking-widest font-medium">
                  {navLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onNavigate(link.id);
                      }}
                      className={`text-left py-2 border-b border-ba-gold/5 flex items-center justify-between ${
                        currentTab === link.id ? 'text-ba-gold pl-2 font-semibold' : 'text-ba-mocha'
                      }`}
                    >
                      <span>{link.label}</span>
                      {currentTab === link.id && <span className="w-1.5 h-1.5 rounded-full bg-ba-gold" />}
                    </button>
                  ))}
                  
                  {/* Category-quick navigations */}
                  <div className="mt-4 pt-4">
                    <span className="block text-[10px] text-ba-text-light/60 uppercase tracking-wider mb-3">
                      Collections
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs font-sans capitalize text-ba-mocha tracking-normal">
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className="py-2 px-3 bg-white/40 rounded-lg text-left hover:bg-ba-blush/20 transition-all duration-200"
                      >
                        Luxury Watches
                      </button>
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className="py-2 px-3 bg-white/40 rounded-lg text-left hover:bg-ba-blush/20 transition-all duration-200"
                      >
                        Jewelry
                      </button>
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className="py-2 px-3 bg-white/40 rounded-lg text-left hover:bg-ba-blush/20 transition-all duration-200"
                      >
                        Bags
                      </button>
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className="py-2 px-3 bg-white/40 rounded-lg text-left hover:bg-ba-blush/20 transition-all duration-200"
                      >
                        Parfums
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom section of drawer */}
              <div className="pt-6 border-t border-ba-gold/10 text-xs text-ba-text-light font-light leading-relaxed flex flex-col gap-3">
                <p>Besoin d'aide ?</p>
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-ba-mocha text-white text-center py-2.5 rounded-full uppercase font-medium tracking-widest hover:bg-ba-gold transition-colors duration-300"
                >
                  Contact WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
