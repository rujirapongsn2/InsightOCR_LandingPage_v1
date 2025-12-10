import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'แพลตฟอร์ม', href: '#platform' },
    { label: 'โซลูชัน', href: '#solutions' },
    { label: 'เปรียบเทียบ', href: '#comparison' },
    { label: 'การใช้งานจริง', href: '#use-cases' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group">
            {/* Logo SVG */}
            <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0 transition-transform group-hover:scale-105 duration-300">
               <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <defs>
                    <linearGradient id="logo_grad1" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FBBF24" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                    <linearGradient id="logo_grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                  {/* Top Swirl (Yellow/Orange) */}
                  <path d="M20 50 C 20 25 45 10 80 15 C 65 20 45 35 40 50 Z" fill="url(#logo_grad1)" />
                  {/* Bottom Swirl (Blue/Green) */}
                  <path d="M20 55 C 20 85 45 100 80 90 C 65 85 45 70 40 55 Z" fill="url(#logo_grad2)" />
                  {/* Accent Dots */}
                  <circle cx="85" cy="15" r="3" fill="#F97316" className="animate-pulse" />
               </svg>
            </div>
            
            {/* Logo Text */}
            <div className="flex flex-col justify-center -space-y-1">
              <span className={`text-2xl font-bold tracking-tight leading-none ${scrolled ? 'text-slate-800' : 'text-slate-800'}`}>
                Softnix
              </span>
              <div className="flex items-baseline leading-none">
                <span className={`text-sm font-bold tracking-wide ${scrolled ? 'text-slate-700' : 'text-slate-700'}`}>
                  Insight
                </span>
                <span className="text-sm font-bold tracking-wide text-[#F97316]">
                  OCR
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className={`text-base font-medium transition-colors hover:text-softnix-primary ${scrolled ? 'text-slate-600' : 'text-slate-700'}`}
              >
                {link.label}
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-softnix-dark text-white px-6 py-2.5 rounded-full text-base font-semibold hover:bg-softnix-primary transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              นัดหมาย Demo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`text-slate-600 hover:text-softnix-dark focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              className="text-slate-700 hover:text-softnix-primary font-medium block text-lg"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact"
            className="bg-softnix-dark text-white px-6 py-3 rounded-lg text-center font-semibold block"
            onClick={() => setIsOpen(false)}
          >
            นัดหมาย Demo
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;