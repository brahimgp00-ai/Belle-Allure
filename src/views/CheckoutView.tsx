import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Truck, CheckCircle2, MessageCircle, ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import { CartItem } from '../types';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';

interface CheckoutViewProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (tab: string) => void;
}

export default function CheckoutView({ cart, onClearCart, onNavigate }: CheckoutViewProps) {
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
      alert('Veuillez remplir tous les champs obligatoires.');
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

  // Standard Morrocan cities list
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
            <span className="text-xs uppercase tracking-widest text-ba-gold font-bold">Commande Confirmée</span>
            <h2 className="font-serif text-3xl font-medium text-ba-mocha">
              Merci pour votre confiance !
            </h2>
          </div>

          {/* Reference display */}
          <div className="bg-ba-ivory p-4 rounded-xl border border-ba-gold/10 w-full font-mono text-sm text-ba-mocha flex flex-col gap-1">
            <span className="text-xs text-ba-text-light/80 uppercase font-sans tracking-wider">Order Reference</span>
            <strong className="text-base text-ba-gold-deep">{orderReference}</strong>
          </div>

          <p className="text-sm font-light text-ba-text-light leading-relaxed max-w-md">
            Our luxury boutique specialists will review and prepare your order right away. We will contact you at <strong>{formData.phone}</strong> to confirm your details before dispatching the parcel.
          </p>

          <div className="pt-4 border-t border-ba-gold/10 w-full space-y-4">
            <p className="text-xs text-ba-text-light/80">
              Need immediate assistance? Click below to text us directly on WhatsApp with your order reference.
            </p>
            <a
              href={`https://wa.me/212600000000?text=Hello%20Belle%20Allure,%20I%20just%20placed%20order%20${orderReference}`}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Contact via WhatsApp</span>
            </a>
            
            <button
              onClick={() => onNavigate('home')}
              className="text-xs text-ba-mocha hover:text-ba-gold uppercase tracking-wider font-semibold underline block mx-auto"
            >
              Return to Home Page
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
        <h2 className="font-serif text-2xl text-ba-mocha mb-3">No Items to Checkout</h2>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold py-3 px-6 rounded-full"
        >
          Return to Boutique
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-6 sm:px-12">
      
      {/* Return triggers */}
      <button
        onClick={() => onNavigate('cart')}
        className="mb-8 flex items-center gap-2 text-xs font-semibold text-ba-text-light hover:text-ba-gold uppercase tracking-wider transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Shopping Bag</span>
      </button>

      <SectionHeading
        eyebrow="Cash on Delivery"
        title="Boutique Checkout"
        description="Provide your delivery coordinates below. Pay comfortably in cash once our luxury parcel reaches your door."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start">
        
        {/* =========================================
            CHECKOUT FORM DETAILS (Column 1-7)
            ========================================= */}
        <div className="lg:col-span-7">
          <GlassCard hoverEffect={false} className="p-6 sm:p-8">
            <h3 className="font-serif text-xl font-medium text-ba-mocha mb-6 border-b border-ba-gold/10 pb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-ba-gold" />
              <span>Informations de Livraison</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* First name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="firstName" className="text-xs uppercase tracking-wider text-ba-text-light font-medium">
                    Prénom <span className="text-ba-rose">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Votre prénom"
                    className="bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40"
                  />
                </div>

                {/* Last name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="lastName" className="text-xs uppercase tracking-wider text-ba-text-light font-medium">
                    Nom <span className="text-ba-rose">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Votre nom"
                    className="bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40"
                  />
                </div>
              </div>

              {/* Phone number */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-xs uppercase tracking-wider text-ba-text-light font-medium">
                  Téléphone <span className="text-ba-rose">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Ex: 0612345678"
                  className="bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 font-sans"
                />
                <span className="text-[10px] text-ba-text-light/50 font-light italic">
                  Nous vous appellerons sur ce numéro pour valider la livraison.
                </span>
              </div>

              {/* City select */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="city" className="text-xs uppercase tracking-wider text-ba-text-light font-medium">
                  Ville <span className="text-ba-rose">*</span>
                </label>
                <select
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none text-ba-mocha cursor-pointer"
                >
                  {moroccanCities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Address detail */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="address" className="text-xs uppercase tracking-wider text-ba-text-light font-medium">
                  Adresse de Livraison <span className="text-ba-rose">*</span>
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="N° de rue, appartement, quartier..."
                  className="bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40"
                />
              </div>

              {/* Delivery notes (optional) */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="notes" className="text-xs uppercase tracking-wider text-ba-text-light font-medium">
                  Notes de livraison <span className="text-ba-text-light/50">(Optionnel)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Instructions particulières pour le livreur..."
                  className="bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-2xl py-3 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-6 bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-md hover:scale-105 disabled:opacity-50"
              >
                {isLoading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>Place Order (Payer à la livraison)</span>
                    <ArrowRight className="w-4 h-4" />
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
          <GlassCard hoverEffect={false} className="p-6 space-y-6">
            <h3 className="font-serif text-lg font-medium text-ba-mocha border-b border-ba-gold/10 pb-4">
              Your Order Contents
            </h3>

            {/* List of items */}
            <div className="divide-y divide-ba-gold/5 max-h-72 overflow-y-auto pr-1 space-y-3.5">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-4 items-center pt-3.5 first:pt-0">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-ba-blush/20 shrink-0 border border-ba-gold/10">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="font-serif text-sm font-medium text-ba-mocha line-clamp-1">
                      {item.product.name}
                    </h4>
                    <span className="text-xs text-ba-text-light/80 font-sans font-light">
                      Qty: {item.quantity} × {item.product.price} DH
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-ba-mocha font-sans shrink-0">
                    {item.product.price * item.quantity} DH
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-3 pt-4 border-t border-ba-gold/15 text-sm font-light text-ba-text-light">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-ba-mocha font-sans">{subtotal} DH</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping & Delivery</span>
                <span className="font-medium text-ba-mocha font-sans">
                  {deliveryCharge === 0 ? 'FREE' : `${deliveryCharge} DH`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-ba-mocha pt-3 border-t border-ba-gold/10">
                <span>Total Amount</span>
                <span className="text-lg text-ba-gold font-sans">{total} DH</span>
              </div>
            </div>

            {/* Safety policy checks */}
            <div className="bg-ba-gold/5 border border-ba-gold/15 p-4 rounded-xl space-y-3.5 text-xs text-ba-text-light font-light leading-relaxed">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-ba-gold shrink-0 mt-0.5" />
                <span>
                  <strong>Cash on Delivery (COD):</strong> You only pay in cash when the delivery agent hands over the packaged box to you.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-ba-gold shrink-0 mt-0.5" />
                <span>
                  Our support lines are open 24/7. Your satisfaction is protected by our luxury quality check protocols.
                </span>
              </div>
            </div>

          </GlassCard>
        </div>

      </div>

    </div>
  );
}
