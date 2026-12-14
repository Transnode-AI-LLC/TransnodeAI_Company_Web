import React from 'react';
import { Shield, Rocket, Compass, Globe, Zap, Brain, CheckCircle2, ArrowRight, Linkedin } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { CONTRIBUTORS } from '../contributors';

const Team: React.FC = () => {
  const { content } = useLanguage();

  const iconMap: Record<string, React.ReactNode> = {
    compass: <Compass size={32} className="text-teal-500" />,
    rocket: <Rocket size={32} className="text-blue-500" />,
    shield: <Shield size={32} className="text-indigo-500" />,
  };

  return (
    <div className="min-h-screen bg-transparent">
      
      {/* Section 1: Hero Block */}
      <section className="relative pt-16 pb-20 md:pt-20 md:pb-24 px-6 overflow-hidden bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div>
           {/* Subtle Floating Icons */}
           <div className="absolute top-0 left-0 text-slate-200 animate-pulse delay-100 hidden md:block"><Globe size={48} /></div>
           <div className="absolute top-10 right-0 text-slate-200 animate-pulse delay-300 hidden md:block"><Brain size={48} /></div>
           
           <h1 className="text-5xl md:text-6xl font-bold text-[#0A2540] mb-6 tracking-tight">
             {content.team.hero.title}
           </h1>
           <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-blue-500 mx-auto rounded-full mb-8"></div>
           <p className="text-xl text-slate-600 leading-relaxed">
             {content.team.hero.subheading}
           </p>
          </div>
        </div>
      </section>

      {/* Section 2: Team Philosophy */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0A2540] text-center mb-16">{content.team.philosophy.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {content.team.philosophy.items.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {iconMap[item.icon]}
                </div>
                <h3 className="text-xl font-bold text-[#0A2540] mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Founding Team Summary */}
      <section className="py-20 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
             <h2 className="text-3xl font-bold text-[#0A2540] mb-6">{content.team.founding.title}</h2>
             <p className="text-lg font-medium text-slate-700 mb-6">{content.team.founding.intro}</p>
             <ul className="space-y-4 mb-8">
               {content.team.founding.bullets.map((point, idx) => (
                 <li key={idx} className="flex items-start gap-3 text-slate-600">
                   <div className="mt-1.5 w-2 h-2 rounded-full bg-teal-500 shrink-0"></div>
                   <span>{point}</span>
                 </li>
               ))}
             </ul>
             <p className="text-slate-500 italic border-l-4 border-teal-500 pl-4 py-2 bg-teal-50/50 rounded-r-lg">
               {content.team.founding.closing}
             </p>
          </div>

          {/* Founders */}
          <div className="grid gap-6 sm:grid-cols-2 relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-teal-500/10 rounded-full blur-3xl -z-10"></div>

             <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src="/assets/averie-yu.webp"
                    alt="Averie Yu, Co-Founder and CEO of Transnode AI"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="mb-1 text-xl font-bold text-[#0A2540]">Averie Yu</p>
                  <p className="mb-4 font-semibold text-teal-600">Co-Founder &amp; CEO</p>
                  <a
                    href="https://www.linkedin.com/in/averi-zhizhen-yu-101014y/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View Averie Yu on LinkedIn"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
                  >
                    <Linkedin size={18} />
                    LinkedIn
                  </a>
                </div>
             </article>

             <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:translate-y-8 sm:hover:translate-y-7">
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src="/assets/peixing-you.jpg"
                    alt="Peixing You, Co-Founder and CTO of Transnode AI"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="mb-1 text-xl font-bold text-[#0A2540]">Peixing You</p>
                  <p className="mb-4 font-semibold text-blue-600">Co-Founder &amp; CTO</p>
                  <a
                    href="https://www.linkedin.com/in/peixing-you-64a577300/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View Peixing You on LinkedIn"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
                  >
                    <Linkedin size={18} />
                    LinkedIn
                  </a>
                </div>
             </article>
          </div>
        </div>
      </section>

      {/* Section 4: Mascot */}
      <section className="overflow-hidden bg-white px-6 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-[2rem] border border-blue-100 bg-gradient-to-br from-sky-50 via-white to-teal-50 p-8 shadow-sm md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:p-12">
          <div className="relative mx-auto flex h-80 w-full max-w-xs items-end justify-center">
            <div className="absolute inset-x-8 bottom-3 h-16 rounded-full bg-blue-300/30 blur-2xl" aria-hidden="true"></div>
            <img
              src="/assets/justin-the-dolphin.png"
              alt="Justin the Dolphin, Transnode AI's mascot"
              className="relative h-full w-auto object-contain drop-shadow-[0_18px_18px_rgba(14,116,144,0.16)]"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-teal-600">Meet Our Mascot</p>
            <h2 className="mb-4 text-3xl font-bold text-[#0A2540] md:text-4xl">Justin the Dolphin</h2>
            <p className="text-lg leading-relaxed text-slate-600">
              Justin represents the curiosity, intelligence, and collaborative spirit behind Transnode AI.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Advisors & Collaborators */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#0A2540] mb-6">{content.team.advisors.title}</h2>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
            {content.team.advisors.description}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {content.team.advisors.areas.map((area, idx) => (
              <span key={idx} className="px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 font-medium flex items-center gap-2">
                <CheckCircle2 size={16} className="text-teal-500" />
                {area}
              </span>
            ))}
          </div>

          <p className="text-slate-500 text-sm max-w-lg mx-auto">
             {content.team.advisors.closing}
          </p>
        </div>
      </section>

      {/* Section 6: Contributors */} 
      <section className="py-20 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#0A2540] mb-4">Contributor List</h2>
            <p className="max-w-2xl text-slate-600 leading-relaxed">
              A shared list of the people who have contributed to Transnode initiatives.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-10 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              {CONTRIBUTORS.map((contributor) => (
                <div
                  key={contributor.name}
                  className="flex h-full flex-col rounded-2xl border border-slate-100 bg-slate-50 p-5"
                >
                  <p className="mb-4 font-semibold text-[#0A2540]">{contributor.name}</p>
                  {contributor.linkedin && (
                    <a
                      href={contributor.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#0A2540] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-600"
                    >
                      {content.contact.socialPlatforms.linkedin}
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Opportunities */}
      <section className="py-24 px-6 bg-[#0A2540] text-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-5xl mx-auto relative z-10 text-center">
           <h2 className="text-4xl md:text-5xl font-bold mb-6">{content.team.opportunities.title}</h2>
           <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
             {content.team.opportunities.description}
           </p>
           
           <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12 text-left max-w-3xl mx-auto">
             {content.team.opportunities.roles.map((role, idx) => (
               <div key={idx} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                 <Zap size={20} className="text-teal-400 shrink-0" />
                 <span className="font-medium text-slate-200">{role}</span>
               </div>
             ))}
           </div>

           <p className="text-slate-400 mb-8">{content.team.opportunities.closing}</p>

           <a 
             href="mailto:contact@transnode.ai?subject=Internship%20Application"
             className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-teal-500/20 transition-all transform hover:scale-105"
           >
             {content.team.opportunities.button}
             <ArrowRight size={20} />
           </a>
        </div>
      </section>

    </div>
  );
};

export default Team;
