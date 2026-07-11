import { useState, useEffect, useRef } from 'react';
import { Menu, X, ShoppingBag, PhoneCall, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string, slug?: string) => void;
  cartCount: number;
}

export default function Navbar({ currentTab, onNavigate, cartCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { language, setLanguage, t, isRtl } = useLanguage();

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

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { id: 'home', label: t('navbar.home') },
    { id: 'shop', label: t('navbar.shop') },
    { id: 'our-story', label: t('navbar.ourStory') },
    { id: 'contact', label: t('navbar.contact') }
  ];

  const languages = [
    { code: 'fr', label: 'Français', labelShort: 'FR' },
    { code: 'en', label: 'English', labelShort: 'EN' },
    { code: 'ar', label: 'العربية', labelShort: 'AR' }
  ];

  const currentLangObj = languages.find(lang => lang.code === language) || languages[0];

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
            className="flex flex-col items-center cursor-pointer select-none text-center"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-wide font-medium text-ba-mocha">
              Belle <span className="italic font-bold text-ba-gold">Allure</span>
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.45em] text-ba-text-light/80 -mt-1 font-sans">
              Boutique Paris - Maroc
            </span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 sm:gap-6">
            
            {/* Assistance Link */}
            <button
              onClick={() => onNavigate('contact')}
              className="hidden lg:flex items-center gap-1.5 text-xs text-ba-text-light hover:text-ba-gold transition-colors duration-200 uppercase tracking-widest"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{t('navbar.assistance')}</span>
            </button>

            {/* Language Switcher Dropdown (Premium Style) */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-ba-gold/15 bg-white/40 hover:bg-white/80 hover:border-ba-gold text-ba-mocha text-xs font-semibold tracking-wider transition-all duration-300 shadow-xs"
                aria-label="Language Selector"
              >
                <Globe className="w-3.5 h-3.5 text-ba-gold-deep" />
                <span>{currentLangObj.labelShort}</span>
                <ChevronDown className={`w-3 h-3 text-ba-text-light transition-transform duration-300 ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isLangDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute mt-2 w-32 bg-white/95 backdrop-blur-md border border-ba-gold/20 rounded-2xl shadow-xl py-2 z-50 ${isRtl ? 'left-0' : 'right-0'}`}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as any);
                          setIsLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors duration-200 flex items-center justify-between ${
                          language === lang.code
                            ? 'text-ba-gold-deep bg-ba-gold/5 font-semibold'
                            : 'text-ba-mocha hover:bg-ba-gold/10'
                        } ${isRtl ? 'text-right flex-row-reverse' : 'text-left'}`}
                      >
                        <span>{lang.label}</span>
                        {language === lang.code && (
                          <span className="w-1.5 h-1.5 rounded-full bg-ba-gold shrink-0" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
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
                    className={`absolute -top-1 bg-ba-gold text-white font-sans text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md ${
                      isRtl ? '-left-1' : '-right-1'
                    }`}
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
              initial={{ x: isRtl ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '100%' : '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`fixed top-0 bottom-0 w-80 max-w-[85vw] bg-ba-ivory p-6 shadow-2xl z-50 flex flex-col justify-between ${
                isRtl 
                  ? 'right-0 left-auto border-l border-ba-gold/15' 
                  : 'left-0 right-auto border-r border-ba-gold/15'
              }`}
            >
              <div>
                {/* Header inside drawer */}
                <div className={`flex items-center justify-between pb-6 border-b border-ba-gold/10 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`flex flex-col ${isRtl ? 'items-end' : 'items-start'}`}>
                    <span className="font-serif text-xl tracking-wide font-medium text-ba-mocha">
                      Belle <span className="italic font-bold text-ba-gold">Allure</span>
                    </span>
                    <span className="text-[7px] uppercase tracking-[0.3em] text-ba-text-light">
                      {t('navbar.premiumModest')}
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
                      className={`py-2 border-b border-ba-gold/5 flex items-center justify-between transition-all duration-300 ${
                        currentTab === link.id ? 'text-ba-gold font-semibold' : 'text-ba-mocha'
                      } ${isRtl ? 'text-right flex-row-reverse pl-0 pr-2' : 'text-left pl-2 pr-0'}`}
                    >
                      <span>{link.label}</span>
                      {currentTab === link.id && <span className="w-1.5 h-1.5 rounded-full bg-ba-gold" />}
                    </button>
                  ))}
                  
                  {/* Category-quick navigations */}
                  <div className="mt-4 pt-4">
                    <span className={`block text-[10px] text-ba-text-light/60 uppercase tracking-wider mb-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                      {t('footer.explore')}
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs font-sans capitalize text-ba-mocha tracking-normal">
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className={`py-2 px-3 bg-white/40 rounded-lg hover:bg-ba-blush/20 transition-all duration-200 ${isRtl ? 'text-right' : 'text-left'}`}
                      >
                        {t('fr' === language ? 'watches' : language === 'ar' ? 'ساعات فاخرة' : 'Watches')}
                      </button>
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className={`py-2 px-3 bg-white/40 rounded-lg hover:bg-ba-blush/20 transition-all duration-200 ${isRtl ? 'text-right' : 'text-left'}`}
                      >
                        {t('fr' === language ? 'Bijoux' : language === 'ar' ? 'مجوهرات' : 'Jewelry')}
                      </button>
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className={`py-2 px-3 bg-white/40 rounded-lg hover:bg-ba-blush/20 transition-all duration-200 ${isRtl ? 'text-right' : 'text-left'}`}
                      >
                        {t('fr' === language ? 'Sacs' : language === 'ar' ? 'حقائب' : 'Bags')}
                      </button>
                      <button 
                        onClick={() => { setIsMobileMenuOpen(false); onNavigate('shop'); }}
                        className={`py-2 px-3 bg-white/40 rounded-lg hover:bg-ba-blush/20 transition-all duration-200 ${isRtl ? 'text-right' : 'text-left'}`}
                      >
                        {t('fr' === language ? 'Parfums' : language === 'ar' ? 'عطور' : 'Perfumes')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom section of drawer */}
              <div className={`pt-6 border-t border-ba-gold/10 text-xs text-ba-text-light font-light leading-relaxed flex flex-col gap-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                <p>{t('contact.showroom')}</p>
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-ba-mocha text-white text-center py-2.5 rounded-full uppercase font-medium tracking-widest hover:bg-ba-gold transition-all duration-300 hover:scale-[1.02]"
                >
                  {t('contact.chatButton')}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
