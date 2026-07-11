import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, HelpCircle, ShieldCheck } from 'lucide-react';
import { CartItem, Product } from '../types';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, q: number) => void;
  onRemoveItem: (productId: string) => void;
  onNavigate: (tab: string, slug?: string) => void;
}

export default function CartView({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate
}: CartViewProps) {
  
  // Calculate pricing breakdown
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryCharge = subtotal > 150 ? 0 : 30; // Free delivery over 150 DH
  const total = subtotal + deliveryCharge;

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-16 min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-20 h-20 rounded-full bg-ba-blush/20 flex items-center justify-center text-ba-gold mb-6 border border-ba-gold/15">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ba-mocha mb-3">
          Votre Panier est Vide
        </h2>
        <p className="text-sm font-light text-ba-text-light max-w-sm mb-8 leading-relaxed">
          You haven't added any premium modestwear piece to your shopping cart yet. Discover our collection of gorgeous accessories.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-3.5 px-8 rounded-full transition-all hover:scale-105"
        >
          Browse Boutique
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-6 sm:px-12">
      <SectionHeading
        eyebrow="Votre Panier"
        title="Boutique Shopping Bag"
        description="Review selected signature items, customize quantities, and prepare your Cash on Delivery shipping details."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
        
        {/* =========================================
            CART ITEMS LIST (Column 1-8)
            ========================================= */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div key={item.product.id} className="w-full">
              <GlassCard hoverEffect={false} className="p-4 sm:p-5 flex gap-4 sm:gap-6 items-center">
              
              {/* Product Thumbnail image */}
              <div 
                onClick={() => onNavigate('product', item.product.slug)}
                className="w-20 sm:w-24 aspect-square rounded-xl overflow-hidden bg-ba-blush/20 shrink-0 cursor-pointer border border-ba-gold/10"
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product Meta specs */}
              <div className="flex-grow min-w-0 space-y-1">
                <span className="text-[10px] text-ba-gold-deep uppercase tracking-wider font-semibold block">
                  {item.product.category}
                </span>
                <h3 
                  onClick={() => onNavigate('product', item.product.slug)}
                  className="font-serif text-base sm:text-lg font-medium text-ba-mocha hover:text-ba-gold cursor-pointer transition-colors line-clamp-1"
                >
                  {item.product.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-ba-gold font-sans">
                  {item.product.price} DH
                </p>
              </div>

              {/* Quantity steppers & Removal triggers */}
              <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
                
                {/* Stepper buttons */}
                <div className="flex items-center border border-ba-gold/15 bg-ba-ivory/40 rounded-full py-1 px-2">
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                    className="p-1 text-ba-text-light hover:text-ba-mocha transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold text-ba-mocha font-sans">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    className="p-1 text-ba-text-light hover:text-ba-mocha transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Trash delete */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="text-ba-text-light/50 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors"
                  aria-label="Delete item from cart"
                  title="Delete item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

              </div>

            </GlassCard>
            </div>
          ))}

          {/* Quick banner notification */}
          <div className="bg-ba-blush/20 border border-ba-gold/10 p-4 rounded-xl text-xs font-light text-ba-mocha flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-ba-gold shrink-0" />
            <span>
              <strong>Note:</strong> We package every order inside our gorgeous signature Belle Allure brand gifts boxes decorated with pink silk ribbons at no additional charges.
            </span>
          </div>

        </div>

        {/* =========================================
            ORDER SUMMARY BOX (Column 9-12)
            ========================================= */}
        <div className="lg:col-span-4">
          <GlassCard hoverEffect={false} className="p-6 space-y-6">
            <h3 className="font-serif text-lg font-medium text-ba-mocha border-b border-ba-gold/10 pb-4">
              Récapitulatif
            </h3>

            {/* Calculations specs */}
            <div className="space-y-3.5 text-sm font-light text-ba-text-light">
              <div className="flex justify-between">
                <span>Subtotal ({cart.reduce((a, i) => a + i.quantity, 0)} items)</span>
                <span className="font-medium text-ba-mocha font-sans">{subtotal} DH</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  <span>Shipping & Handling</span>
                  <HelpCircle className="w-3.5 h-3.5 text-ba-text-light/40" title="Free delivery on orders above 150 DH." />
                </span>
                <span className="font-medium text-ba-mocha font-sans">
                  {deliveryCharge === 0 ? 'FREE' : `${deliveryCharge} DH`}
                </span>
              </div>

              {deliveryCharge > 0 && (
                <div className="text-[10px] text-ba-rose font-medium bg-ba-rose/5 p-2 rounded-lg text-center">
                  Add {(150 - subtotal)} DH more to unlock FREE DELIVERY!
                </div>
              )}
            </div>

            {/* Grand Total */}
            <div className="flex justify-between text-base font-semibold border-t border-ba-gold/10 pt-4 text-ba-mocha">
              <span>Grand Total</span>
              <span className="text-lg text-ba-gold font-sans">{total} DH</span>
            </div>

            {/* Direct buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-4 rounded-full transition-all shadow-md hover:scale-105 flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('shop')}
                className="w-full border border-ba-mocha/20 text-ba-mocha hover:text-ba-gold text-xs font-semibold uppercase tracking-widest py-3.5 rounded-full transition-all text-center block"
              >
                Continue Shopping
              </button>
            </div>

          </GlassCard>
        </div>

      </div>

    </div>
  );
}
