import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Truck, CheckCircle2, MessageCircle, ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import { CartItem } from '../types';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/products';

interface CheckoutViewProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (tab: string) => void;
}

export default function CheckoutView({ cart, onClearCart, onNavigate }: CheckoutViewProps) {
  const { t, getLocalized, isRtl } = useLanguage();

  // Form input states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    city: 'Casablanca',
    address: '',
    notes: ''
  });

  // Submission success control
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderReference, setOrderReference] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Math totals
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryCharge = subtotal > 150 ? 0 : 30;
  const total = subtotal + deliveryCharge;

  // Handle inputs modification
  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Process form submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.address) {
      alert(t('contact.formTitle'));
      return;
    }

    setIsLoading(true);

    // Simulate database submission latency
    setTimeout(() => {
      // Generate a luxury order number
      const randNum = Math.floor(10000 + Math.random() * 90000);
      const orderRef = `BA-${randNum}`;
      
      setOrderReference(orderRef);
      setIsLoading(false);
      setIsSubmitted(true);
      onClearCart();
    }, 1500);
  };

  // Standard Moroccan cities list
  const moroccanCities = [
    'Casablanca', 'Rabat', 'Marrakech', 'Tangier', 'Agadir', 'Fez', 'Meknes', 'Oujda', 'Kenitra', 'Tetouan', 'Safi', 'Mohammedia', 'El Jadida'
  ];

  // SUCCESS SCREEN
  if (isSubmitted) {
    return (
      <div className="pt-32 pb-16 max-w-2xl mx-auto px-6 text-center">
        <GlassCard hoverEffect={false} className="p-8 sm:p-12 space-y-6 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
            className="w-16 h-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center border border-green-500/20"
          >
            <CheckCircle2 className="w-8 h-8" />
          </motion.div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-ba-gold font-bold">{t('common.checkoutSuccess')}</span>
            <h2 className="font-serif text-3xl font-medium text-ba-mocha">
              {t('checkout.orderSubmitted')}
            </h2>
          </div>

          {/* Reference display */}
          <div className="bg-ba-ivory p-4 rounded-xl border border-ba-gold/10 w-full font-mono text-sm text-ba-mocha flex flex-col gap-1">
            <span className="text-xs text-ba-text-light/80 uppercase font-sans tracking-wider">Order Reference</span>
            <strong className="text-base text-ba-gold-deep">{orderReference}</strong>
          </div>

          <p className="text-sm font-light text-ba-text-light leading-relaxed max-w-md">
            {t('checkout.orderSubmittedDesc')}
          </p>

          <div className="pt-4 border-t border-ba-gold/10 w-full space-y-4">
            <p className="text-xs text-ba-text-light/80 font-light">
              {t('checkout.sub')}
            </p>
            <a
              href={`https://wa.me/212600000000?text=Hello%20Belle%20Allure,%20I%20just%20placed%20order%20${orderReference}`}
              target="_blank"
              rel="noreferrer"
              className={`w-full bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-md ${isRtl ? 'flex-row-reverse' : ''}`}
            >
              <MessageCircle className="w-4 h-4 fill-white text-white" />
              <span>{t('checkout.whatsappConfirm')}</span>
            </a>
            
            <button
              onClick={() => onNavigate('home')}
              className="text-xs text-ba-mocha hover:text-ba-gold uppercase tracking-wider font-semibold underline block mx-auto transition-colors"
            >
              {t('checkout.backHome')}
            </button>
          </div>
        </GlassCard>
      </div>
    );
  }

  // EMPTY CHECKOUT FALLBACK
  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-16 text-center">
        <h2 className="font-serif text-2xl text-ba-mocha mb-3">{t('common.emptyCart')}</h2>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold py-3 px-6 rounded-full"
        >
          {t('common.backToShop')}
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-6 sm:px-12">
      
      {/* Return triggers */}
      <button
        onClick={() => onNavigate('cart')}
        className={`mb-8 flex items-center gap-2 text-xs font-semibold text-ba-text-light hover:text-ba-gold uppercase tracking-wider transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}
      >
        <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
        <span>{t('navbar.cart')}</span>
      </button>

      <SectionHeading
        eyebrow={t('common.checkout')}
        title={t('checkout.title')}
        description={t('checkout.sub')}
      />

      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start ${isRtl ? 'dir-rtl' : 'dir-ltr'}`}>
        
        {/* =========================================
            CHECKOUT FORM DETAILS (Column 1-7)
            ========================================= */}
        <div className="lg:col-span-7">
          <GlassCard hoverEffect={false} className="p-6 sm:p-8">
            <h3 className={`font-serif text-xl font-medium text-ba-mocha mb-6 border-b border-ba-gold/10 pb-4 flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <Truck className="w-5 h-5 text-ba-gold" />
              <span>{t('checkout.stepBilling')}</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* First name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="firstName" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t('checkout.firstName')} <span className="text-ba-rose">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder={t('checkout.firstName')}
                    className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>

                {/* Last name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="lastName" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t('checkout.lastName')} <span className="text-ba-rose">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder={t('checkout.lastName')}
                    className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>
              </div>

              {/* Phone number */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('checkout.phone')} <span className="text-ba-rose">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={t('checkout.phonePlaceholder')}
                  className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 font-sans ${isRtl ? 'text-right' : 'text-left'}`}
                />
                <span className={`text-[10px] text-ba-text-light/50 font-light italic ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('checkout.sub')}
                </span>
              </div>

              {/* City select */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="city" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('checkout.city')} <span className="text-ba-rose">*</span>
                </label>
                <select
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none text-ba-mocha cursor-pointer ${isRtl ? 'text-right' : 'text-left'}`}
                >
                  {moroccanCities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Address detail */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="address" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('checkout.address')} <span className="text-ba-rose">*</span>
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder={t('checkout.addressPlaceholder')}
                  className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 ${isRtl ? 'text-right' : 'text-left'}`}
                />
              </div>

              {/* Delivery notes (optional) */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="notes" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('checkout.notes')}
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder={t('checkout.notesPlaceholder')}
                  className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-2xl py-3 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 resize-none ${isRtl ? 'text-right' : 'text-left'}`}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-6 bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-95 disabled:opacity-50"
              >
                {isLoading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>{t('checkout.placeOrder', { total })}</span>
                    <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </>
                )}
              </button>

            </form>
          </GlassCard>
        </div>

        {/* =========================================
            BILLS BREAKDOWN SUMMARY (Column 8-12)
            ========================================= */}
        <div className="lg:col-span-5">
          <GlassCard hoverEffect={false} className={`p-6 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <h3 className="font-serif text-lg font-medium text-ba-mocha border-b border-ba-gold/10 pb-4">
              {t('checkout.summaryTitle')}
            </h3>

            {/* List of items */}
            <div className={`divide-y divide-ba-gold/5 max-h-72 overflow-y-auto space-y-3.5 ${isRtl ? 'pl-1' : 'pr-1'}`}>
              {cart.map((item) => (
                <div key={item.product.id} className={`flex gap-4 items-center pt-3.5 first:pt-0 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-ba-blush/20 shrink-0 border border-ba-gold/10">
                    <img
                      src={item.product.images[0]}
                      alt={getLocalized(item.product, 'name')}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="font-serif text-sm font-medium text-ba-mocha line-clamp-1">
                      {getLocalized(item.product, 'name')}
                    </h4>
                    <span className="text-xs text-ba-text-light/80 font-sans font-light">
                      {t('common.quantity')}: {item.quantity} × {item.product.price} {t('common.currency')}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-ba-mocha font-sans shrink-0">
                    {item.product.price * item.quantity} {t('common.currency')}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className={`space-y-3 pt-4 border-t border-ba-gold/15 text-sm font-light text-ba-text-light ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className={`flex justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span>{t('common.subtotal')}</span>
                <span className="font-medium text-ba-mocha font-sans">{subtotal} {t('common.currency')}</span>
              </div>
              <div className={`flex justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span>{t('common.delivery')}</span>
                <span className="font-medium text-ba-mocha font-sans">
                  {deliveryCharge === 0 ? t('common.deliveryFree') : `${deliveryCharge} ${t('common.currency')}`}
                </span>
              </div>
              <div className={`flex justify-between text-base font-semibold text-ba-mocha pt-3 border-t border-ba-gold/10 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span>{t('common.total')}</span>
                <span className="text-lg text-ba-gold font-sans">{total} {t('common.currency')}</span>
              </div>
            </div>

            {/* Safety policy checks */}
            <div className={`bg-ba-gold/5 border border-ba-gold/15 p-4 rounded-xl space-y-3.5 text-xs text-ba-text-light font-light leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-start gap-2.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <Truck className="w-4 h-4 text-ba-gold shrink-0 mt-0.5" />
                <span>
                  <strong>{t('checkout.codTitle')}:</strong> {t('checkout.codDesc')}
                </span>
              </div>
              <div className={`flex items-start gap-2.5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <ShieldAlert className="w-4 h-4 text-ba-gold shrink-0 mt-0.5" />
                <span>
                  {t('footer.description')}
                </span>
              </div>
            </div>

          </GlassCard>
        </div>

      </div>

    </div>
  );
}
