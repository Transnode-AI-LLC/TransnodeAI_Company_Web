
import React from 'react';
import { useLanguage } from './LanguageContext';
import { UserCheck, Zap, Users, Globe } from 'lucide-react';
import { NeoSurface } from './ui/NeoBrutal';

const Audience: React.FC = () => {
  const { content } = useLanguage();
  
  // Icon mapping matching the order in translations file
  const icons = [UserCheck, Zap, Users, Globe];

  return (
    <section className="py-24 bg-[#0A2540] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{content.audience.title}</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">{content.audience.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.audience.items.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <NeoSurface key={idx} tone={(['cyan', 'rose', 'sun', 'mint'] as const)[idx % 4]} className="p-6 text-[#172033]">
                <div className="w-10 h-10 border-2 border-[#172033] bg-white rounded-md flex items-center justify-center mb-4 text-violet-700 shadow-[3px_3px_0_#172033]">
                  <Icon size={20} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-800">
                  {item.text}
                </p>
              </NeoSurface>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Audience;
