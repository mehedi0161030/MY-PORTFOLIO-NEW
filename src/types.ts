export type PortfolioCategory = 'youtube' | 'reel' | 'motion';

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: PortfolioCategory;
  videoUrl: string; // Embed URL
  thumbnailUrl: string; // Image showing cinematic frame
  duration: string;
  client: string;
  role: string;
  tags: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
  iconName: string;
  colorClass: string;
}
