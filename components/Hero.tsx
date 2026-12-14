import React from 'react';
import { Heart } from 'lucide-react';
import ThreeBackground from './ThreeBackground';
import { useLanguage } from './LanguageContext';

interface HeroProps {
  onSignUpClick: () => void;
  onInvestorClick: () => void;
  onCrowdfundClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSignUpClick, onInvestorClick, onCrowdfundClick }) => {
  const { content } = useLanguage();

  return (
    <section className="startup-hero relative min-h-screen flex items-center text-white overflow-hidden pt-20">
      
      {/* 3D Background - Takes over the visual space */}
      <ThreeBackground />
      <div className="startup-aurora z-0" aria-hidden="true" />
      
      {/* Gradient overlay to ensure text readability on the left */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540] via-[#0A2540]/80 to-transparent pointer-events-none z-0" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-8 lg:gap-12 items-center z-10 w-full">
        
        {/* Copy */}
        <div className="max-w-3xl space-y-7 md:space-y-8 animate-fade-in-up">
          <div className="startup-pill inline-flex items-center rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-100 backdrop-blur-md">
            <span className="mr-2 h-2 w-2 rounded-full bg-cyan-300 animate-pulse shadow-[0_0_14px_rgba(103,232,249,0.9)]" style={{ animationDuration: '4s' }}></span>
            {content.hero.badge}
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-balance">
            {content.hero.headlineStart} <span className="startup-gradient-text">{content.hero.headlineHighlight}</span> {content.hero.headlineEnd}
          </h1>
          
          <p className="max-w-2xl rounded-2xl border border-white/15 border-l-4 border-l-cyan-300 bg-[#071d33]/60 px-6 py-5 text-base sm:text-lg leading-relaxed text-slate-100 shadow-xl shadow-black/10 backdrop-blur-md">
            {content.hero.subheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-2 items-stretch sm:items-center">
            <button
              onClick={onSignUpClick}
              className="rounded-xl border-2 border-[#172033] bg-cyan-300 px-8 py-4 font-black text-[#071d33] shadow-[5px_5px_0_#172033] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-cyan-200 hover:shadow-[7px_7px_0_#172033] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#172033]"
            >
              {content.hero.ctaPrimary}
            </button>

            <button 
              onClick={onInvestorClick}
              className="startup-cta px-8 py-4 rounded-xl text-white font-bold"
            >
              {content.hero.ctaSecondary}
            </button>
            <button 
              onClick={onCrowdfundClick}
              className="flex items-center justify-center gap-2 rounded-xl border border-rose-300/35 bg-rose-400/15 px-8 py-4 font-bold text-rose-100 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-rose-200/60 hover:bg-rose-400/25"
            >
               <Heart size={18} className="text-pink-400" />
               {content.hero.ctaCrowdfund}
            </button>
          </div>
        </div>

        {/* Right side spacer to let the 3D object show through */}
        <div className="hidden md:block h-full min-h-[500px]">
             {/* The 3D background provides the visual here */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
