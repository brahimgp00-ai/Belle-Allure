import { motion } from 'motion/react';
import { Heart, Sparkles, BookOpen, Compass, Stars } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import GoldenDivider from '../components/GoldenDivider';

interface OurStoryViewProps {
  onNavigate: (tab: string) => void;
}

export default function OurStoryView({ onNavigate }: OurStoryViewProps) {
  
  const timelineMilestones = [
    {
      year: '2024',
      title: 'We Started with Very Little',
      subtitle: 'La Naissance à Casablanca',
      description: 'In a tiny studio room in Casablanca, Belle Allure was founded on a simple, singular vision: to curate Modest Luxury Accessories of superior elegance that make every modest woman feel absolute dignity, grace, and confidence without compromises.',
      icon: <Compass className="w-5 h-5 text-ba-gold" />
    },
    {
      year: '2025',
      title: 'Late Nights Became Normal',
      subtitle: 'Craftsmanship and Hand-Tied Ribbons',
      description: 'As collections began to expand, we made a commitment that remains central to this day: every item is personally verified and wrapped inside our iconic blush-colored luxury boxes with double-tied satin gold ribbons. No shortcuts, only pure attention to detail.',
      icon: <Sparkles className="w-5 h-5 text-ba-gold" />
    },
    {
      year: '2026',
      title: 'Nationwide Delivery Mastery',
      subtitle: 'To Every Elegant Woman in Morocco',
      description: 'Today, Belle Allure serves thousands of gorgeous women from Tangier to Agadir. We support local delivery agents and maintain our 24/48 hours Cash on Delivery service so premium boutique elegance is accessible to every doorstep across the Kingdom.',
      icon: <Stars className="w-5 h-5 text-ba-gold" />
    }
  ];

  return (
    <div className="pt-28 pb-16 min-h-screen">
      
      {/* Immersive Photo Hero Header */}
      <section className="relative py-24 sm:py-32 bg-ba-mocha text-white overflow-hidden border-b border-ba-gold/20">
        
        {/* Blurry decorative background image */}
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: 'url("https://belleallure.ma/wp-content/uploads/2026/04/1-1-scaled.jpeg")' }} />
        
        {/* Golden radial atmospheric overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-ba-mocha/80 to-ba-mocha" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.35em] text-ba-gold-light font-semibold block"
          >
            Our Heritage & Values
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide leading-tight text-ba-ivory"
          >
            The Story of Belle Allure
          </motion.h1>
          <div className="w-24 h-[1px] bg-ba-gold-light mx-auto my-6" />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base font-light text-ba-ivory/80 leading-relaxed max-w-xl mx-auto"
          >
            How a humble dream of modest luxury turned into Casablanca’s favorite accessories boutique, wrapped in pink, gold, and hand-woven passion.
          </motion.p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="max-w-4xl mx-auto px-6 sm:px-12 py-20 text-center space-y-6">
        <div className="w-10 h-10 rounded-full bg-ba-gold/10 flex items-center justify-center text-ba-gold mx-auto mb-4">
          <BookOpen className="w-5 h-5" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-ba-mocha">
          Dignified Style, Selected with Pure Love
        </h2>
        <p className="text-sm font-light text-ba-text-light leading-relaxed max-w-2xl mx-auto">
          At Belle Allure, we believe fashion should elevate, never restrict. Our modest philosophy is reflected in clean geometrical silhouettes, soft materials, and classic champagne golds that speak of inner nobility and outer modesty. Each item tells a tale of design, craftsmanship, and pure boutique devotion.
        </p>
      </section>

      {/* =========================================
          VERTICAL TIMELINE (3 Milestones)
          ========================================= */}
      <section className="max-w-4xl mx-auto px-6 sm:px-12 relative">
        
        {/* Central Vertical Connector Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-ba-gold via-ba-gold/40 to-transparent hidden md:block" />

        <div className="space-y-12 md:space-y-20 relative z-10">
          {timelineMilestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row items-center justify-between gap-8 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                
                {/* 1. Left side Content Card */}
                <div className="w-full md:w-[45%]">
                  <GlassCard hoverEffect={true} className="p-6 sm:p-8 space-y-4">
                    <span className="font-serif text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-ba-gold-light to-ba-gold-deep block">
                      {milestone.year}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-ba-mocha">
                        {milestone.title}
                      </h3>
                      <h4 className="text-xs uppercase tracking-wider text-ba-gold-deep font-semibold">
                        {milestone.subtitle}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm font-light text-ba-text-light leading-relaxed">
                      {milestone.description}
                    </p>
                  </GlassCard>
                </div>

                {/* 2. Central Pin Bullet */}
                <div className="w-10 h-10 rounded-full bg-ba-ivory-soft border border-ba-gold shadow-md hidden md:flex items-center justify-center shrink-0 z-20 absolute left-1/2 -translate-x-1/2">
                  {milestone.icon}
                </div>

                {/* 3. Opposite Spacer Column to maintain balance */}
                <div className="hidden md:block w-[45%]" />

              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Call to action section */}
      <section className="mt-24 text-center space-y-6 max-w-2xl mx-auto px-6">
        <div className="w-12 h-[1px] bg-ba-gold mx-auto" />
        <h3 className="font-serif text-xl sm:text-2xl font-medium text-ba-mocha">
          Be Part of Our Journey
        </h3>
        <p className="text-sm font-light text-ba-text-light leading-relaxed max-w-md mx-auto">
          Explore our signature boutique collection today and experience premium modest lifestyle.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="bg-ba-mocha hover:bg-ba-gold text-white text-xs font-semibold uppercase tracking-widest py-3.5 px-8 rounded-full transition-all shadow-sm hover:scale-105"
        >
          Shop the Boutique
        </button>
      </section>

    </div>
  );
}
