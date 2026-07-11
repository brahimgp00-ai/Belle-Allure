import { useState, ChangeEvent, FormEvent } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';

export default function ContactView() {
  const { t, isRtl } = useLanguage();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'General Question',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert(t('contact.formTitle'));
      return;
    }
    // Simulate API delivery
    setIsSent(true);
    setFormState({
      name: '',
      email: '',
      subject: 'General Question',
      message: ''
    });
    setTimeout(() => {
      setIsSent(false);
    }, 5000);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-6 sm:px-12">
      <SectionHeading
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        description={t('contact.description')}
      />

      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start ${isRtl ? 'dir-rtl' : 'dir-ltr'}`}>
        
        {/* =========================================
            CONTACT COORDINATES & INFO (Column 1-5)
            ========================================= */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* WhatsApp Direct card */}
          <GlassCard hoverEffect={true} className={`p-6 border-ba-gold bg-green-50/20 ${isRtl ? 'border-r-4 text-right' : 'border-l-4 text-left'}`}>
            <div className={`flex items-start gap-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 shrink-0">
                <MessageCircle className="w-6 h-6 fill-green-500" />
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="font-serif text-lg font-medium text-ba-mocha">
                  {t('contact.whatsappSupport')}
                </h3>
                <p className="text-xs text-ba-text-light font-light leading-relaxed">
                  {t('contact.whatsappDesc')}
                </p>
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold uppercase tracking-wider py-2.5 px-5 rounded-full transition-colors shadow-sm"
                >
                  {t('contact.chatButton')}
                </a>
              </div>
            </div>
          </GlassCard>

          {/* Details list card */}
          <GlassCard hoverEffect={false} className={`p-6 sm:p-8 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <h3 className="font-serif text-lg font-medium text-ba-mocha border-b border-ba-gold/10 pb-4">
              {t('contact.coordinates')}
            </h3>

            <div className="space-y-5 text-sm font-light text-ba-text-light">
              
              {/* Address */}
              <div className={`flex items-start gap-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <MapPin className="w-5 h-5 text-ba-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-medium text-ba-mocha text-xs uppercase tracking-wider">{t('contact.showroom')}</h4>
                  <p className="text-xs">
                    {t('contact.showroomDesc')}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className={`flex items-start gap-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Phone className="w-5 h-5 text-ba-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-medium text-ba-mocha text-xs uppercase tracking-wider">{t('contact.phoneTitle')}</h4>
                  <p className="text-xs font-sans">
                    {t('contact.phoneDesc')}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className={`flex items-start gap-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Mail className="w-5 h-5 text-ba-gold shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-medium text-ba-mocha text-xs uppercase tracking-wider">{t('contact.emailTitle')}</h4>
                  <p className="text-xs font-sans">
                    contact@belleallure.ma
                  </p>
                </div>
              </div>

            </div>
          </GlassCard>

        </div>

        {/* =========================================
            SEND A DIRECT MESSAGE FORM (Column 6-12)
            ========================================= */}
        <div className="lg:col-span-7">
          <GlassCard hoverEffect={false} className="p-6 sm:p-8">
            <h3 className={`font-serif text-xl font-medium text-ba-mocha mb-6 border-b border-ba-gold/10 pb-4 flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <Mail className="w-5 h-5 text-ba-gold" />
              <span>{t('contact.formTitle')}</span>
            </h3>

            {isSent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/20 rounded-2xl p-6 text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-medium text-ba-mocha">{t('contact.formSuccess')}</h4>
                <p className="text-xs text-ba-text-light font-light max-w-sm mx-auto">
                  {t('contact.formSuccessDesc')}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t('contact.labelName')} <span className="text-ba-rose">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder={t('contact.placeholderName')}
                    className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t('contact.labelEmail')} <span className="text-ba-rose">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder={t('contact.placeholderEmail')}
                    className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 font-sans ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t('contact.labelSubject')}
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-full py-2.5 px-4 text-xs focus:outline-none text-ba-mocha cursor-pointer ${isRtl ? 'text-right' : 'text-left'}`}
                  >
                    <option value="General Question">{t('contact.subjects.general')}</option>
                    <option value="Order Support">{t('contact.subjects.order')}</option>
                    <option value="Restock Requests">{t('contact.subjects.restock')}</option>
                    <option value="Business Inquiries">{t('contact.subjects.business')}</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className={`text-xs uppercase tracking-wider text-ba-text-light font-medium ${isRtl ? 'text-right' : 'text-left'}`}>
                    {t('contact.labelMessage')} <span className="text-ba-rose">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder={t('contact.placeholderMessage')}
                    className={`bg-white/40 border border-ba-gold/15 focus:border-ba-gold rounded-2xl py-3 px-4 text-xs focus:outline-none placeholder:text-ba-text-light/40 resize-none ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:scale-[1.01] active:scale-95 ${isRtl ? 'flex-row-reverse' : ''}`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t('contact.buttonSend')}</span>
                </button>

              </form>
            )}

          </GlassCard>
        </div>

      </div>

    </div>
  );
}
