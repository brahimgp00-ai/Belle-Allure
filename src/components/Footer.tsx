import { Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { t, isRtl } = useLanguage();

  return (
    <footer className="bg-ba-mocha text-white font-sans mt-24 border-t border-ba-gold/20">
      
      {/* Decorative Golden Band */}
      <div className="h-1 w-full bg-gradient-to-r from-ba-gold-deep via-ba-gold-light to-ba-gold-deep" />

      {/* Main Footer Container */}
      <div className={`max-w-7xl mx-auto px-6 sm:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 ${isRtl ? 'text-right' : 'text-left'}`}>
        
        {/* Column 1: Brand Info */}
        <div className="md:col-span-1 space-y-4">
          <div className={`flex flex-col cursor-pointer ${isRtl ? 'items-end' : 'items-start'}`} onClick={() => onNavigate('home')}>
            <span className="font-serif text-3xl tracking-wide font-medium text-ba-ivory">
              Belle <span className="italic font-bold text-ba-gold-light">Allure</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.45em] text-ba-ivory/60 -mt-1 font-sans">
              Boutique Paris - Maroc
            </span>
          </div>
          <p className="text-sm font-light text-ba-ivory/70 leading-relaxed pt-2">
            {t('footer.description')}
          </p>
          <div className={`flex items-center gap-3 pt-2 text-ba-gold-light ${isRtl ? 'flex-row-reverse' : ''}`}>
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span className="text-xs uppercase tracking-wider font-semibold">{t('home.features.quality')}</span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium text-ba-gold-light tracking-wide">
            {t('footer.explore')}
          </h4>
          <ul className="space-y-2 text-sm font-light text-ba-ivory/80">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-ba-gold-light transition-colors duration-200">
                {t('navbar.home')}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('shop')} className="hover:text-ba-gold-light transition-colors duration-200">
                {t('navbar.shop')}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('our-story')} className="hover:text-ba-gold-light transition-colors duration-200">
                {t('navbar.ourStory')}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('contact')} className="hover:text-ba-gold-light transition-colors duration-200">
                {t('navbar.contact')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact details */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium text-ba-gold-light tracking-wide">
            {t('footer.customerService')}
          </h4>
          <ul className="space-y-3.5 text-sm font-light text-ba-ivory/80">
            <li className={`flex items-start gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <MapPin className="w-4 h-4 text-ba-gold-light shrink-0 mt-0.5" />
              <span>{t('footer.location')}, {t('contact.showroomDesc').split(' (')[0]}</span>
            </li>
            <li className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <Phone className="w-4 h-4 text-ba-gold-light shrink-0" />
              <a href="https://wa.me/212600000000" target="_blank" rel="noreferrer" className="hover:text-ba-gold-light transition-colors duration-200 font-sans">
                +212 600-000000 (WhatsApp)
              </a>
            </li>
            <li className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <Mail className="w-4 h-4 text-ba-gold-light shrink-0" />
              <a href="mailto:contact@belleallure.ma" className="hover:text-ba-gold-light transition-colors duration-200 font-sans">
                contact@belleallure.ma
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter Simulation */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium text-ba-gold-light tracking-wide">
            Belle Allure
          </h4>
          <p className="text-sm font-light text-ba-ivory/70 leading-relaxed">
            {t('contact.description')}
          </p>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert(t('contact.formSuccess'));
            }} 
            className="flex flex-col gap-2 pt-2"
          >
            <input
              type="email"
              placeholder={t('contact.placeholderEmail')}
              required
              className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-4 text-xs focus:outline-none focus:border-ba-gold-light placeholder:text-white/40 font-sans"
            />
            <button
              type="submit"
              className="bg-ba-gold hover:bg-ba-gold-light text-white rounded-full py-2.5 px-4 text-xs font-medium uppercase tracking-widest transition-all duration-300 active:scale-95"
            >
              {t('contact.buttonSend')}
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom copyright area */}
      <div className="border-t border-white/10 py-6 px-6 sm:px-12">
        <div className={`max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-ba-ivory/50 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <p>© {currentYear} Belle Allure Maroc. {t('footer.rights')}</p>
          <p className={`flex items-center gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <span>Selected with</span>
            <Heart className="w-3 h-3 text-ba-rose fill-ba-rose animate-pulse" />
            <span>in Casablanca & Paris</span>
          </p>
        </div>
      </div>

    </footer>
  );
}
