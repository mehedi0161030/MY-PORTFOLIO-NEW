/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Flame } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'py-4 bg-[#050505]/80 backdrop-blur-md border-b border-gold-metallic/15'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Elite Branding */}
        <button
          id="header-logo-btn"
          onClick={() => scrollToSection('hero')}
          className="flex items-center space-x-2 group cursor-pointer text-left focus:outline-none"
        >
          <div className="relative w-8 h-8 flex items-center justify-center rounded bg-gradient-to-br from-[#D4AF37] to-[#C9A227] p-[1px] shadow-[0_0_15px_rgba(212,175,55,0.25)]">
            <div className="w-full h-full bg-[#050505] rounded flex items-center justify-center">
              <Flame size={15} className="text-gold-metallic group-hover:text-gold-champagne transition-colors duration-300" />
            </div>
            {/* Edge light */}
            <div className="absolute inset-x-0 -bottom-[1px] h-[1px] bg-gradient-to-r from-transparent via-[#F7E7B5] to-transparent opacity-80" />
          </div>
          <span className="font-display text-sm md:text-base font-semibold tracking-[0.25em] text-white group-hover:text-gold-metallic transition-colors duration-300">
            ELITE<span className="text-gold-metallic font-light">CUTS</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-10">
          {['portfolio', 'about', 'contact'].map((item) => (
            <button
              key={item}
              id={`nav-link-${item}`}
              onClick={() => scrollToSection(item)}
              className="text-xs font-mono font-medium tracking-[0.2em] text-gray-400 hover:text-gold-champagne cursor-pointer transition-colors duration-300 uppercase relative py-2 group focus:outline-none"
            >
              {item}
              {/* Luxury Micro-underline dynamic glow */}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#C9A227] group-hover:w-full transition-all duration-300 opacity-80 shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
            </button>
          ))}
        </nav>

        {/* Interactive Luxury CTA Button */}
        <div className="hidden md:block">
          <button
            id="desktop-cta-btn"
            onClick={() => scrollToSection('contact')}
            className="reflection-btn relative px-6 py-2.5 rounded-sm text-xs font-mono tracking-[0.15em] text-black font-bold bg-gradient-to-r from-gold-metallic via-[#F7E7B5] to-gold-royal shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.65)] hover:scale-[1.03] transition-all duration-300 cursor-pointer focus:outline-none border-none"
          >
            LET'S COLLABORATE
            <div className="shine-sweep" />
          </button>
        </div>

        {/* Mobile Hamburguer Toggle */}
        <button
          id="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-300 hover:text-gold-metallic transition-colors focus:outline-none p-1 cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[65px] bg-[#050505]/95 backdrop-blur-lg border-b border-gold-metallic/10 transition-all duration-500 ease-in-out md:hidden overflow-hidden ${
          mobileMenuOpen ? 'max-h-[350px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="flex flex-col space-y-6 px-8">
          {['portfolio', 'about', 'contact'].map((item) => (
            <button
              key={item}
              id={`mobile-nav-link-${item}`}
              onClick={() => scrollToSection(item)}
              className="text-left text-sm font-mono tracking-[0.2em] text-gray-350 hover:text-gold-metallic uppercase py-1 border-b border-gold-metallic/5 cursor-pointer focus:outline-none"
            >
              {item}
            </button>
          ))}
          <button
            id="mobile-cta-btn"
            onClick={() => scrollToSection('contact')}
            className="w-full text-center py-3 rounded-sm text-xs font-mono font-bold tracking-[0.2em] text-black bg-gradient-to-r from-gold-metallic to-[#C9A227] shadow-[0_0_10px_rgba(212,175,55,0.25)] hover:shadow-[0_0_15px_rgba(212,175,55,0.45)] transition-all cursor-pointer focus:outline-none"
          >
            LET'S COLLABORATE
          </button>
        </div>
      </div>
    </header>
  );
}
