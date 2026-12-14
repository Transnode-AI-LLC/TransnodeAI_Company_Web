import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from './LanguageContext';

// Define the available views
export type ViewState = 'home' | 'team' | 'focus' | 'products' | 'contact' | 'legal';

interface NavbarProps {
  currentView: ViewState;
}

const Navbar: React.FC<NavbarProps> = ({ currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { content } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: content.nav.focus, to: "/focus", view: 'focus' as ViewState },
    { label: content.nav.products, to: "/products", view: 'products' as ViewState },
    { label: content.nav.team, to: "/team", view: 'team' as ViewState },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    setIsOpen(false);
  };

  const handleContactClick = () => {
    setIsOpen(false);
  };

  // Force dark background if not on Home or if scrolled
  const showBackground = scrolled || currentView !== 'home';

  const isActive = (view: ViewState) => currentView === view;

  return (
    <nav 
      aria-label="Primary navigation"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        showBackground ? 'border-white/10 bg-[#071d33]/90 py-3 shadow-[0_12px_34px_rgba(2,12,27,0.18)] backdrop-blur-xl' : 'border-transparent bg-gradient-to-b from-[#071d33]/55 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" onClick={handleLogoClick} aria-label="Transnode AI home" className="group flex min-h-11 items-center space-x-3 rounded-xl pr-2 focus-visible:outline-none">
          <div className="w-10 h-10 shrink-0 rounded-xl overflow-hidden border border-white/15 shadow-sm bg-white flex items-center justify-center text-[#0A2540] transition-transform duration-200 group-hover:scale-105">
            <img
            src="https://image2url.com/r2/default/images/1770160431668-5265145b-14c5-4e22-b311-74114638ceeb.jpg"
            alt="Transnode Logo"
            className="w-full h-full object-contain p-0.5"
            />
          </div>
          <span className="text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-teal-400 transition-colors flex items-center gap-1.5">
            Transnode
            <span className="font-light text-teal-400">AI, LLC</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-md">
          {navLinks.map((link) => (
            <Link 
              key={link.label} 
              to={link.to}
              onClick={handleLinkClick}
              aria-current={isActive(link.view) ? 'page' : undefined}
              className={`flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-all ${
                 isActive(link.view) ? 'bg-white/12 text-white shadow-sm ring-1 ring-white/10' : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            to="/contact"
            onClick={handleContactClick}
            aria-current={currentView === 'contact' ? 'page' : undefined}
            className={`flex min-h-11 items-center rounded-full border px-5 text-sm font-bold transition-all ${currentView === 'contact' ? 'border-teal-500 bg-teal-500 text-[#071d33]' : 'border-teal-400/40 bg-teal-400/10 text-white hover:border-teal-300 hover:bg-teal-400/20'}`}
          >
            {content.nav.contact}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-navigation" className="absolute left-0 top-full h-[calc(100dvh-4.5rem)] w-full border-t border-white/10 bg-[#071d33]/98 px-6 py-8 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <Link 
                key={link.label} 
                to={link.to} 
                aria-current={isActive(link.view) ? 'page' : undefined}
                className={`flex min-h-14 items-center rounded-xl border px-4 text-lg font-semibold transition-colors ${
                    isActive(link.view) ? 'border-teal-400/30 bg-teal-400/10 text-teal-300' : 'border-white/10 text-white hover:bg-white/[0.06]'
                }`}
                onClick={handleLinkClick}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              to="/contact"
              onClick={handleContactClick}
              className={`w-full py-4 mt-4 rounded-lg font-bold text-center ${currentView === 'contact' ? 'bg-teal-600 text-white' : 'bg-white/10 text-white border border-white/20'}`}
            >
              {content.nav.contact}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
