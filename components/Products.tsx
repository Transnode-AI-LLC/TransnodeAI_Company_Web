
import React from 'react';
import { ArrowRight, Sparkles, ExternalLink } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { PRODUCTS } from '../constants';
import { NeoSurface, NeoTag } from './ui/NeoBrutal';

interface ProductsProps {
  onJoinWaitlistClick: () => void;
  onQuoteClick: () => void;
}

const Products: React.FC<ProductsProps> = ({ onJoinWaitlistClick, onQuoteClick }) => {
  const { content } = useLanguage();

  return (
    <section id="products" className="bg-transparent py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
             <span className="page-kicker">{content.products.label}</span>
             <h2 className="text-3xl md:text-5xl font-bold text-[#0A2540] mt-3 text-balance">{content.products.title}</h2>
          </div>
          <button className="flex items-center gap-2 text-[#0A2540] font-semibold border-b-2 border-teal-500 pb-1 hover:text-teal-600 transition-colors">
            {content.products.roadmapBtn} <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {content.products.items.map((product, idx) => {
            const isService = PRODUCTS[idx]?.isService;
            const isAuthenly = product.name === 'Authenly';
            
            return (
              <NeoSurface key={idx} tone={(['violet', 'cyan', 'sun'] as const)[idx % 3]} className="startup-card flex h-full flex-col p-8">
                <div className="mb-6">
                  <NeoTag tone={isService ? 'sun' : 'mint'} className="text-xs uppercase">
                    {product.status || (isService ? 'Service Available' : 'Coming Soon')}
                  </NeoTag>
                </div>
                {isAuthenly && (
                  <img
                    src="/assets/authenly-logo.png"
                    alt="Authenly"
                    className="mb-5 h-11 w-auto max-w-[10rem] object-contain object-left"
                  />
                )}
                {!isAuthenly && <h3 className="text-2xl font-bold text-[#0A2540]">{product.name}</h3>}
                <p className="text-slate-500 font-medium mb-6 italic">{product.tagline}</p>
                
                <ul className="space-y-3 mb-8 flex-grow">
                  {product.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-slate-700">
                      <Sparkles className="text-teal-500 shrink-0 mt-1" size={14} />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>

                {(product.betaLink || product.websiteLink) && (
                  <div className="mb-4">
                    <div className="flex flex-col gap-2">
                      {product.betaLink && (
                        <a 
                          href={product.betaLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-teal-600 font-bold hover:text-teal-700 transition-colors text-sm"
                        >
                          <ExternalLink size={16} /> {product.betaLinkText || 'Download'}
                        </a>
                      )}
                      {product.websiteLink && (
                        <a 
                          href={product.websiteLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-[#0A2540] font-bold hover:text-teal-700 transition-colors text-sm"
                        >
                          <ExternalLink size={16} /> {product.websiteLinkText || 'Visit Website'}
                        </a>
                      )}
                    </div>
                    {product.disclaimer && (
                      <p className="text-[10px] text-slate-400 mt-1 italic">
                        * {product.disclaimer}
                      </p>
                    )}
                  </div>
                )}

                {!product.betaLink && !product.websiteLink && (
                  <button 
                    onClick={isService ? onQuoteClick : onJoinWaitlistClick}
                    className={`w-full py-3 rounded-lg border font-semibold transition-all duration-300 ${
                      isService 
                      ? 'bg-[#0A2540] text-white border-[#0A2540] hover:bg-teal-600 hover:border-teal-600' 
                      : 'border-slate-300 text-slate-700 hover:border-[#0A2540] hover:bg-[#0A2540] hover:text-white'
                    }`}
                  >
                    {isService ? content.products.quoteBtn : content.products.waitlistBtn}
                  </button>
                )}
              </NeoSurface>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
