/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X, Play, Folder, User, Tag, Clock } from 'lucide-react';
import { PortfolioItem } from '../types';

interface VideoModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export default function VideoModal({ item, onClose }: VideoModalProps) {
  // Prevent body scrolling when open
  useEffect(() => {
    if (item) {
      document.body.style.overflow = 'hidden';
      
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [item, onClose]);

  if (!item) return null;

  // Convert standard watch or share links to correct embed player links
  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    
    // Vimeo processing
    if (url.includes('vimeo.com')) {
      if (url.includes('player.vimeo.com')) {
        return url;
      }
      const match = url.match(/vimeo\.com\/(\d+)/);
      if (match && match[1]) {
        return `https://player.vimeo.com/video/${match[1]}`;
      }
    }
    
    // YouTube processing
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      if (url.includes('youtube.com/embed/')) {
        return url;
      }
      let videoId = '';
      if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1].split('?')[0];
      } else {
        const match = url.match(/[?&]v=([^&#]*)/);
        if (match && match[1]) {
          videoId = match[1];
        }
      }
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }
    
    return url;
  };

  const getSrcParams = (url: string) => {
    const isVimeo = url.includes('player.vimeo.com');
    if (isVimeo) {
      return 'autoplay=1&muted=0';
    }
    return 'autoplay=1&mute=0&rel=0';
  };

  const isVertical = item.category === 'reel' || item.category === 'motion';
  const embedUrl = getEmbedUrl(item.videoUrl);
  const srcParams = getSrcParams(embedUrl);
  const finalSrc = embedUrl ? `${embedUrl}${embedUrl.includes('?') ? '&' : '?'}${srcParams}` : '';

  return (
    <div 
      id="video-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto bg-black-pure/85 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      {/* Decorative gold bloom directly behind modal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[500px] rounded-full bg-gold-metallic/10 blur-[130px] pointer-events-none -z-10" />

      {/* Main Container - Beautiful Glassmorphism Panel */}
      <div
        id="video-modal-container"
        className={`relative w-full luxury-glass-bright rounded shadow-[0_0_80px_rgba(212,175,55,0.15)] overflow-hidden focus:outline-none ${
          isVertical 
            ? 'max-w-[380px] aspect-[9/16] max-h-[85vh]' 
            : 'max-w-4xl aspect-video'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button with gold highlight */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black-pure/80 border border-gold-metallic/20 hover:border-gold-metallic/80 text-gold-champagne flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 shadow-md"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Media Frame Region */}
        <div 
          className="w-full h-full relative bg-zinc-950 flex items-center justify-center overflow-hidden"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Embedded Responsive Player */}
            <iframe
              id="modal-video-iframe"
              src={finalSrc}
              title={item.title}
              className="w-full h-full border-0 relative z-10"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            {/* Fine Edge Light reflecting off the screen */}
            <div className="absolute inset-0 p-[1px] bg-gradient-to-b from-[#D4AF37]/30 to-transparent pointer-events-none z-20" />
          </div>
        </div>

        {/* Project Meta Information Content Panel */}
        <div className="hidden" />
      </div>
    </div>
  );
}
