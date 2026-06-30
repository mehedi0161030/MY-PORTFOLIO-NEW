/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Film, 
  SlidersHorizontal, 
  Tv,
  MessageSquare, 
  Server, 
  Mail, 
  Youtube, 
  Instagram, 
  CheckCircle,
  Eye,
  Workflow
} from 'lucide-react';

import { PORTFOLIO_ITEMS, SOCIAL_LINKS } from './data';
import { PortfolioItem } from './types';

// Importing Custom Sub-components
import GlowBackground from './components/GlowBackground';
import Header from './components/Header';
import PortfolioCard from './components/PortfolioCard';
import VideoModal from './components/VideoModal';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  // Filter items by category for individual categorical presentations
  const youtubeItems = PORTFOLIO_ITEMS.filter(item => item.category === 'youtube');
  const reelItems = PORTFOLIO_ITEMS.filter(item => item.category === 'reel');
  const motionItems = PORTFOLIO_ITEMS.filter(item => item.category === 'motion');

  const handleExploreProject = () => {
    const portfolioElement = document.getElementById('portfolio');
    if (portfolioElement) {
      const headerOffset = 80;
      const elementPosition = portfolioElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative min-h-screen text-[#f3f4f6] selection:bg-[#D4AF37] selection:text-[#050505] antialiased">
      {/* 1. Cinematic Ambient Lighting Canvas */}
      <GlowBackground />

      {/* 2. Floating Glass Header */}
      <Header />

      <main className="relative z-10">
        
        {/* ========================================================
            SECTION 1: HERO SECTION
           ======================================================== */}
        <section 
          id="hero" 
          className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-28 pb-16 overflow-hidden"
        >
          {/* Subtle atmospheric golden glare lines */}
          <div className="absolute top-[40%] left-[15%] w-[35vw] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent blur-[1px]" />
          <div className="absolute top-[60%] right-[10%] w-[40vw] h-[1px] bg-gradient-to-r from-transparent via-[#C9A227]/20 to-transparent blur-[1.5px]" />

          {/* Floating Luxury Elements in background */}
          <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-[#F7E7B5]/20 blur-md animate-slow-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-4 h-4 rounded-full bg-[#D4AF37]/15 blur-lg animate-slow-pulse" />

          {/* Core Text content container */}
          <div className="text-center max-w-4xl space-y-8 z-10">
            
            {/* Elite badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold-metallic/25 bg-[#0A0A0A]/60 backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.12)]">
              <Sparkles size={11} className="text-[#D4AF37] animate-pulse" />
              <span className="text-[10px] md:text-xs font-mono tracking-[0.25em] text-[#F7E7B5] uppercase font-semibold">
                ELITE CINEMATOGRAPHY & POST-PRODUCTION
              </span>
            </div>

            {/* Editor Name - Supreme Display Typography */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-[900] tracking-[10px] md:tracking-[18px] uppercase select-none leading-none">
                <span className="bg-gradient-to-b from-white via-white to-gray-405 bg-clip-text text-transparent">
                  MEHEDI
                </span>
                <br />
                <span className="editorial-gold-text gold-glow-text">
                  VISUALS
                </span>
               </h1>
              
              {/* Premium cinematic tagline */}
              <p className="text-xs sm:text-sm font-sans font-light tracking-[0.3em] uppercase text-gold-metallic/80 max-w-2xl mx-auto pt-2">
                Creating Visual Experiences That Leave A Lasting Impression
              </p>
            </div>

            {/* Luxury CTA Button */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
              <button
                id="hero-explore-btn"
                onClick={handleExploreProject}
                className="reflection-btn w-full sm:w-auto px-10 py-4 rounded-sm text-xs font-mono font-bold tracking-[0.2em] text-black bg-gradient-to-r from-gold-metallic via-[#F7E7B5] to-gold-royal shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.75)] hover:scale-[1.04] transition-all duration-300 cursor-pointer focus:outline-none flex items-center justify-center space-x-2"
              >
                <span>EXPLORE PORTFOLIO</span>
                <ArrowRight size={13} className="text-black ml-1 group-hover:translate-x-1 transition-transform" />
                <div className="shine-sweep" />
              </button>
              
              {/* Secondary technical status badge */}
              <div className="flex items-center space-x-2.5 text-gray-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-metallic opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-metallic"></span>
                </span>
                <span className="text-[10px] font-mono tracking-widest uppercase text-gray-450">
                  BOOKINGS OPEN FOR Q3/Q4
                </span>
              </div>
            </div>
          </div>

          {/* Aesthetic Scroll Down Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none">
            <span className="text-[9px] font-mono tracking-[0.3em] text-gray-500 uppercase">
              SCROLL TO SHIFT
            </span>
            <div className="w-[1.5px] h-10 bg-gradient-to-b from-gold-metallic/50 to-transparent animate-slow-pulse" />
          </div>
        </section>


        {/* ========================================================
            SECTION 2: PORTFOLIO SHOWCASE
           ======================================================== */}
        <section 
          id="portfolio" 
          className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto space-y-32"
        >
          {/* Aesthetic Section Header */}
          <div className="text-center space-y-4">
            <span className="text-[11px] font-mono tracking-[0.4em] text-gold-metallic/80 uppercase block">
              [ 01 — THE PORTFOLIO ]
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-widest text-white">
              CRAFTED <span className="bg-gradient-to-r from-gold-metallic via-gold-champagne to-gold-royal bg-clip-text text-transparent">EDITING</span>
            </h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
          </div>

          {/* ----------------------------------------------------
              CATEGORY 1: YOUTUBE LONG FORM (16:9 Showcase)
             ---------------------------------------------------- */}
          <div id="category-youtube" className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gold-metallic/10 pb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gold-metallic/5 border border-gold-metallic/15 flex items-center justify-center">
                  <Tv size={16} className="text-[#D4AF37]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#D4AF37]/80">01 / BRAND & DIRECTORIAL</span>
                  <h3 className="font-display text-lg md:text-xl font-bold tracking-widest text-white uppercase mt-0.5">
                    YouTube Long Form
                  </h3>
                </div>
              </div>
              <p className="text-xs text-gray-400 font-light max-w-md">
                16:9 cinematic productions mapping heavy brand integration, deep grading curves, and rich documentaries.
              </p>
            </div>

            {/* Grid of 3 YouTube items */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {youtubeItems.map((item) => (
                <PortfolioCard 
                  key={item.id} 
                  item={item} 
                  onSelect={setSelectedItem} 
                />
              ))}
            </div>
          </div>

          {/* ----------------------------------------------------
              CATEGORY 2: REELS / SHORT FORM (9:16 Showcase)
             ---------------------------------------------------- */}
          <div id="category-reels" className="space-y-12 pt-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gold-metallic/10 pb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gold-metallic/5 border border-gold-metallic/15 flex items-center justify-center">
                  <Film size={15} className="text-[#D4AF37]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#D4AF37]/80">02 / PHONE PORTRAITS</span>
                  <h3 className="font-display text-lg md:text-xl font-bold tracking-widest text-white uppercase mt-0.5">
                    Reels / Short Form
                  </h3>
                </div>
              </div>
              <p className="text-xs text-gray-400 font-light max-w-md">
                9:16 vertical luxury captures. Synchronized motion frames engineered to capture high retention.
              </p>
            </div>

            {/* Grid of 3 Vertical Smartphone-framed Reels */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {reelItems.map((item) => (
                <PortfolioCard 
                  key={item.id} 
                  item={item} 
                  onSelect={setSelectedItem} 
                />
              ))}
            </div>
          </div>

          {/* ----------------------------------------------------
              CATEGORY 3: MOTION GRAPHICS REELS (9:16 Custom Framing)
             ---------------------------------------------------- */}
          <div id="category-motion" className="space-y-12 pt-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gold-metallic/10 pb-6 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/5 border border-gold-metallic/15 flex items-center justify-center">
                  <SlidersHorizontal size={15} className="text-[#D4AF37]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#D4AF37]/80">03 / VFX & RENDER REELS</span>
                  <h3 className="font-display text-lg md:text-xl font-bold tracking-widest text-white uppercase mt-0.5">
                    Motion Graphics Reels
                  </h3>
                </div>
              </div>
              <p className="text-xs text-gray-400 font-light max-w-md">
                Avant-garde volumetric simulation layers, custom text tracking, particle fields, and sound symmetry.
              </p>
            </div>

            {/* Grid of 3 Custom motion cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {motionItems.map((item) => (
                <PortfolioCard 
                  key={item.id} 
                  item={item} 
                  onSelect={setSelectedItem} 
                />
              ))}
            </div>
          </div>
        </section>


        {/* ========================================================
            SECTION 3: ABOUT SECTION
           ======================================================== */}
        <section 
          id="about" 
          className="relative py-28 px-6 md:px-12 overflow-hidden"
        >
          {/* Subtle gold bloom below about container */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full bg-gold-metallic/5 blur-[120px] pointer-events-none -z-10" />

          <div className="max-w-4xl mx-auto space-y-12">
            
            <div className="text-center space-y-3">
              <span className="text-[11px] font-mono tracking-[0.4em] text-gold-metallic/80 uppercase block">
                [ 02 — THE PHILOSOPHY ]
              </span>
              <h2 className="text-2xl md:text-4xl font-display font-black tracking-wider text-white uppercase">
                THE MIND BEHIND THE GRAIN
              </h2>
              <div className="h-[1px] w-14 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
            </div>

            {/* Clean Capsule Container - Premium Blur glass panel */}
            <div className="luxury-glass p-8 md:p-14 rounded-2xl md:rounded-[36px] shadow-[0_0_50px_rgba(212,175,55,0.08)] relative overflow-hidden group hover:border-[#D4AF37]/35 transition-all duration-700">
              
              {/* Glossy highlight line */}
              <div className="absolute top-[1px] inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-[#F7E7B5]/40 to-transparent" />

              <div className="space-y-8 relative z-10">
                <p className="font-display text-base sm:text-xl md:text-2xl text-gray-250 font-light leading-relaxed tracking-wide text-center">
                  "I transform raw narratives into high-end, world-class cinematic experiences through deep visual editing, dynamic speed symmetry, bespoke motion design, and rich acoustic engineering."
                </p>

                {/* Micro tech info list */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gold-metallic/10 text-center max-w-2xl mx-auto">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest block uppercase">EXPERIENCE</span>
                    <span className="text-sm font-semibold text-white">2+ Years Elite</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest block uppercase">GLOBAL CLIENTS</span>
                    <span className="text-sm font-semibold text-white">35+ Brand Houses</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest block uppercase">TOOL PREFERENCE</span>
                    <span className="text-sm font-semibold text-white font-mono">AE / Premiere / Davinci</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest block uppercase">CERTIFICATION</span>
                    <span className="text-sm font-semibold text-white">REDCINE Elite</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* ========================================================
            SECTION 4: CONTACT SECTION / FOOTER
           ======================================================== */}
        <section 
          id="contact" 
          className="relative py-28 px-6 md:px-12 flex flex-col justify-center items-center overflow-hidden border-t border-gold-metallic/10"
        >
          {/* Subtle atmosphere glares */}
          <div className="absolute bottom-0 inset-x-0 h-[40vh] bg-gradient-to-t from-gold-metallic/5 to-transparent pointer-events-none -z-10" />

          <div className="max-w-4xl w-full text-center space-y-14 z-10">
            <div className="space-y-4">
              <span className="text-[11px] font-mono tracking-[0.4em] text-gold-metallic/80 uppercase block">
                [ 03 — CONNECT TERMINAL ]
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black tracking-widest text-white uppercase">
                COMMISSION <span className="bg-gradient-to-r from-gold-metallic to-gold-champagne bg-clip-text text-transparent">THE ART</span>
              </h2>
              <p className="text-xs md:text-sm text-gray-400 font-light max-w-md mx-auto">
                Secure a professional edit pass for your lifestyle campaigns, high-end YouTube entries, or premium commercial clips.
              </p>
            </div>

            {/* Gorgeous Contact Launch Platform cards - Interactive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 md:gap-5 max-w-5xl mx-auto">
              {SOCIAL_LINKS.map((link) => {
                // Instantiating responsive react-icon triggers matching strings safely
                const renderIcon = () => {
                  switch (link.iconName) {
                    case 'MessageSquare': return <MessageSquare size={16} />;
                    case 'Server': return <Server size={16} />;
                    case 'Mail': return <Mail size={16} />;
                    case 'Youtube': return <Youtube size={16} />;
                    case 'Instagram': return <Instagram size={16} />;
                    default: return <Mail size={16} />;
                  }
                };

                return (
                  <a
                    key={link.name}
                    id={`contact-link-${link.name.toLowerCase()}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer referrer"
                    className={`group block p-5 rounded-2xl md:rounded-3xl border luxury-glass bg-black-pure/70 text-center transition-all duration-500 hover:-translate-y-2 relative overflow-hidden ${link.colorClass}`}
                  >
                    {/* Glow reflection dynamic sweep absolute within card */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-metallic/2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Gilded border shine on hover */}
                    <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/0 group-hover:via-[#D4AF37]/60 to-transparent duration-500" />

                    <div className="flex flex-col items-center space-y-3 relative z-10">
                      {/* Icon Container block */}
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-black-pure border border-gold-metallic/15 group-hover:border-gold-metallic/50 shadow-inner group-hover:scale-110 transition-all duration-300">
                        {renderIcon()}
                      </div>

                      {/* Info lines elements */}
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono tracking-widest text-[#F7E7B5]/80 uppercase block">
                          {link.name}
                        </span>
                        <span className="text-[9px] text-gray-550 block truncate max-w-[130px] mx-auto font-mono">
                          {link.handle}
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Final luxury prompt banner */}
            <div className="pt-8 space-y-6">
              <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mx-auto" />
              
              <h3 className="font-display text-lg sm:text-2xl md:text-3xl font-extrabold tracking-[0.18em] text-white select-none gold-glow-text-bright">
                LET'S CREATE SOMETHING EXCEPTIONAL.
              </h3>

              <div className="flex items-center justify-center space-x-1.5 text-gray-500 text-[10px] font-mono tracking-wider">
                <span>ESTABLISHED 2018</span>
                <span>•</span>
                <span>ALL RIGHTS RESERVED</span>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ========================================================
          PORTFOLIO LIGHTBOX: MOUNTABLE CINEMATIC MODAL PLAYER
         ======================================================== */}
      <VideoModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </div>
  );
}
