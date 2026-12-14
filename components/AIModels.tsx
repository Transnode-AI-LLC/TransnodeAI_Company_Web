
import React from 'react';
import { useLanguage } from './LanguageContext';

const AIModels: React.FC = () => {
  const { content } = useLanguage();

  return (
    <section className="py-12 border-b border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* AI Models Section */}
        <div>
            <p className="text-center text-xs font-bold text-slate-400 tracking-[0.2em] uppercase mb-10">
              {content.aiModels.title}
            </p>
            
            {/* Logos Container */}
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
               
               {/* OpenAI */}
               <a href="https://openai.com" target="_blank" rel="noreferrer" aria-label="OpenAI" className="flex h-9 items-center justify-center transition-transform hover:scale-105">
                 <span className="text-xl md:text-2xl font-semibold tracking-[-0.055em] text-[#111111]">OpenAI</span>
               </a>

               {/* Gemini */}
               <a href="https://deepmind.google/technologies/gemini/" target="_blank" rel="noreferrer" className="flex items-center justify-center transition-transform hover:scale-105">
                 <img 
                   src="https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg" 
                   alt="Google Gemini" 
                   className="h-8 md:h-9 w-auto" 
                 />
               </a>

               {/* Claude (Anthropic) */}
               <a href="https://www.anthropic.com" target="_blank" rel="noreferrer" aria-label="Claude by Anthropic" className="flex h-9 items-center justify-center gap-2 transition-transform hover:scale-105">
                 <img src="/assets/claude-mark.svg" alt="" aria-hidden="true" className="h-6 w-6 md:h-7 md:w-7" />
                 <span className="font-serif text-xl md:text-2xl font-semibold text-[#1c1c1c] tracking-tight">Claude</span>
               </a>

               {/* Meta Llama */}
               <a href="https://llama.meta.com" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 transition-transform hover:scale-105">
                 <img 
                   src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" 
                   alt="Meta" 
                   className="h-5 md:h-6 w-auto" 
                 />
                 <span className="font-bold text-slate-800 text-lg md:text-xl tracking-tight leading-none mt-0.5">Llama</span>
               </a>

            </div>
        </div>
      </div>
    </section>
  );
};

export default AIModels;
