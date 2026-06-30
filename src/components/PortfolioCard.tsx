/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, Calendar, User, Eye, Sparkles } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioCardProps {
  key?: string;
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
}

export default function PortfolioCard({ item, onSelect }: PortfolioCardProps) {
  const isYouTube = item.category === 'youtube';
  const isReel = item.category === 'reel';
  const isMotion = item.category === 'motion';

  return (
    <div
      id={`portfolio-card-${item.id}`}
      onClick={() => onSelect(item)}
      className="group cursor-pointer relative transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
    >
      {/* Dynamic Aesthetic Framework Wrapper */}
      <div 
        className={`relative rounded luxury-glass overflow-hidden shine-sweep-container transition-all duration-500 ${
          isYouTube 
            ? 'aspect-video w-full border border-gold-metallic/20 hover:border-gold-metallic/65 shadow-lg hover:shadow-[0_0_35px_rgba(212,175,55,0.25)]' 
            : isReel 
              ? 'aspect-[9/16] w-full max-w-[290px] mx-auto border border-gold-metallic/30 hover:border-gold-metallic/70 shadow-xl hover:shadow-[0_0_40px_rgba(212,175,55,0.3)]'
              : 'aspect-[9/16] w-full max-w-[290px] mx-auto border border-dashed border-gold-metallic/40 hover:border-solid hover:border-gold-metallic/75 shadow-xl hover:shadow-[0_0_45px_rgba(212,175,55,0.35)]'
        }`}
      >
        {/* Cinematic Backdrop Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-70 group-hover:opacity-85"
          />
          {/* Elite gold atmospheric gradient overlay over image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black-pure via-black-deep/55 to-transparent z-10" />
          
          {/* Subtle horizontal gradient color pass */}
          <div className="absolute inset-0 bg-gradient-to-r from-gold-royal/10 via-transparent to-black-pure/45 z-10" />
        </div>

        {/* Shine gloss overlay sweep element (triggers on hover) */}
        <div className="shine-sweep" />

        {/* Smartphone bezel or creative framing overlay */}
        {isReel && (
          <div className="absolute inset-x-4 top-2 h-4 flex items-center justify-between z-20 pointer-events-none">
            <span className="text-[7.5px] font-mono text-white/50 tracking-widest">LTE 10:10</span>
            {/* Interactive camera notch */}
            <div className="w-10 h-2 bg-black-pure/90 border border-gold-metallic/10 rounded-full mx-auto shadow-md" />
            <span className="text-[7.5px] font-mono text-white/50">92%</span>
          </div>
        )}

        {isMotion && (
          <div className="absolute inset-3 z-20 pointer-events-none border border-gold-metallic/10 rounded-xl">
            {/* Ticks and viewport corners resembling After Effects/C4D layout */}
            <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-gold-metallic/40" />
            <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-gold-metallic/40" />
            <div className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-gold-metallic/40" />
            <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-gold-metallic/40" />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[6px] font-mono text-gold-metallic/60 tracking-widest uppercase">
              RENDER GRID: LIVE
            </div>
          </div>
        )}

        {/* Main interactive center hover action (The Glowing Play Orb) */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-[#050505]/90 border border-gold-metallic/35 group-hover:border-gold-metallic shadow-lg group-hover:scale-110 transition-all duration-300">
            <Play size={16} className="text-[#F7E7B5] translate-x-[1.5px] fill-[#F7E7B5]/30 group-hover:fill-[#F7E7B5] transition-all" />
            
            {/* Deep glow ripple around button */}
            <div className="absolute inset-0 rounded-full border border-gold-metallic/10 group-hover:animate-slow-pulse group-hover:scale-125 z-[-1]" />
            <div className="absolute -inset-1.5 rounded-full border border-[#D4AF37]/5 group-hover:scale-150 transition-all duration-500 z-[-1]" />
          </div>
        </div>

        {/* Card Details: Duration Badge */}
        <div className="absolute top-3 right-3 z-20 px-2 py-0.5 rounded bg-black-pure/75 border border-gold-metallic/20 text-[9px] font-mono tracking-widest text-[#F7E7B5] flex items-center space-x-1">
          <Eye size={8} className="text-gold-metallic" />
          <span>{item.duration}</span>
        </div>

        {/* Content overlays matching category */}
        <div className="hidden">
          {/* Brand/Client badge */}
          <div className="flex items-center space-x-1.5 mb-1.5">
            {isMotion && <Sparkles size={10} className="text-gold-metallic animate-spin" style={{ animationDuration: '6s' }} />}
            <span className="text-[10px] text-gold-metallic font-mono tracking-[0.2em] uppercase font-semibold">
              {item.client}
            </span>
          </div>

          {/* Cinematic Title name */}
          <h4 className="font-display text-sm md:text-base font-bold tracking-wider text-white line-clamp-1 group-hover:text-gold-champagne transition-colors duration-300">
            {item.title}
          </h4>

          {/* Quick role tags snippet */}
          <p className="text-[11px] text-gray-400 font-light mt-1.5 line-clamp-2">
            {item.description}
          </p>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gold-metallic/10">
            <span className="text-[9.5px] text-gray-500 font-mono tracking-wider flex items-center">
              <User size={9} className="mr-1 text-gold-royal" />
              {item.role}
            </span>
            <span className="text-[10px] text-gold-champagne font-mono flex items-center group-hover:underline">
              PLAY PROJECT &rarr;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
