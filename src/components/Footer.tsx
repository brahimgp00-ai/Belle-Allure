import { ShoppingBag, Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ba-mocha text-white font-sans mt-24 border-t border-ba-gold/20">
      
      {/* Decorative Golden Band */}
      <div className="h-1 w-full bg-gradient-to-r from-ba-gold-deep via-ba-gold-light to-ba-gold-deep" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Column 1: Brand Info */}
        <div className="md:col-span-1 space-y-4">
          <div className="flex flex-col cursor-pointer" onClick={() => onNavigate('home')}>
            <span className="font-serif text-3xl tracking-wide font-medium text-ba-ivory">
              Belle <span className="italic font-bold text-ba-gold-light">Allure</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.45em] text-ba-ivory/60 -mt-1 font-sans">
              Boutique Paris - Maroc
            </span>
          </div>
          <p className="text-sm font-light text-ba-ivory/70 leading-relaxed pt-2">
            Feminine modestwear wrapped in blush tones, champagne gold, and boutique elegance. Selected with care to express timeless beauty and dignity.
          </p>
          <div className="flex items-center gap-3 pt-2 text-ba-gold-light">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs uppercase tracking-wider font-semibold">100% Selected Premium Quality</span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium text-ba-gold-light tracking-wide">
            Navigation
          </h4>
          <ul className="space-y-2 text-sm font-light text-ba-ivory/80">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-ba-gold-light transition-colors duration-200">
                Home Page
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('shop')} className="hover:text-ba-gold-light transition-colors duration-200">
                Shop Collection
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('our-story')} className="hover:text-ba-gold-light transition-colors duration-200">
                Our Story
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-ba-gold-light transition-colors duration-200">
                Contact & Support
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact details */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium text-ba-gold-light tracking-wide">
            Boutique Contact
          </h4>
          <ul className="space-y-3.5 text-sm font-light text-ba-ivory/80">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-ba-gold-light shrink-0 mt-0.5" />
              <span>Casablanca, Gauthier District, Morocco</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-ba-gold-light shrink-0" />
              <a href="https://wa.me/212600000000" target="_blank" rel="noreferrer" className="hover:text-ba-gold-light transition-colors duration-200">
                +212 600-000000 (WhatsApp)
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-ba-gold-light shrink-0" />
              <a href="mailto:contact@belleallure.ma" className="hover:text-ba-gold-light transition-colors duration-200">
                contact@belleallure.ma
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter Simulation */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium text-ba-gold-light tracking-wide">
            Boutique Letters
          </h4>
          <p className="text-sm font-light text-ba-ivory/70 leading-relaxed">
            Subscribe to receive priority collection restocks, limited editions, and VIP invitations.
          </p>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert("Merci de vous être abonnée à notre lettre d'information !");
            }} 
            className="flex flex-col gap-2 pt-2"
          >
            <input
              type="email"
              placeholder="votre.email@domain.com"
              required
              className="bg-white/10 border border-white/20 text-white rounded-full py-2 px-4 text-xs focus:outline-none focus:border-ba-gold-light placeholder:text-white/40 font-sans"
            />
            <button
              type="submit"
              className="bg-ba-gold hover:bg-ba-gold-light text-white rounded-full py-2 px-4 text-xs font-medium uppercase tracking-widest transition-colors duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom copyright area */}
      <div className="border-t border-white/10 py-6 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-ba-ivory/50">
          <p>© {currentYear} Belle Allure Maroc. Rebuilt with 3D Luxury Framework.</p>
          <p className="flex items-center gap-1">
            <span>Selected with</span>
            <Heart className="w-3 h-3 text-ba-rose fill-ba-rose animate-pulse" />
            <span>in Casablanca & Paris</span>
          </p>
        </div>
      </div>

    </footer>
  );
}
