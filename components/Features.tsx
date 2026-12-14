import React from 'react';
import { useLanguage } from './LanguageContext';
import { ShieldCheck, BookOpen, Network, Zap } from 'lucide-react';
import { NeoSurface } from './ui/NeoBrutal';

const Features: React.FC = () => {
  const { content } = useLanguage();
  
  // Map icons to the translated items based on index order which matches constant order
  const icons = [ShieldCheck, BookOpen, Network, Zap];

  return (
    <section id="focus" className="overflow-hidden bg-transparent py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="page-kicker mb-4">What drives us</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0A2540] mb-4 text-balance">{content.features.title}</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-violet-600 via-cyan-500 to-rose-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {content.features.items.map((feature, idx) => {
            const Icon = icons[idx];
            return (
              <NeoSurface key={idx} tone={(['violet', 'cyan', 'rose', 'sun'] as const)[idx % 4]} className="startup-card group p-8 md:p-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 ${idx % 4 === 0 ? 'bg-violet-100 text-violet-700' : idx % 4 === 1 ? 'bg-cyan-100 text-cyan-700' : idx % 4 === 2 ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                  <Icon size={28} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#0A2540] mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </NeoSurface>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
