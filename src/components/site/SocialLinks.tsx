// src/components/site/SocialLinks.tsx

import type { IconType } from 'react-icons';
import {
  FaBehance,
  FaDiscord,
  FaDribbble,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaMedium,
  FaStackOverflow,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { LuGlobe } from 'react-icons/lu';
import type { SocialLink } from '@/types';

const ICONS: Record<string, IconType> = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  twitter: FaXTwitter,
  x: FaXTwitter,
  instagram: FaInstagram,
  facebook: FaFacebookF,
  youtube: FaYoutube,
  dribbble: FaDribbble,
  medium: FaMedium,
  behance: FaBehance,
  discord: FaDiscord,
  stackoverflow: FaStackOverflow,
};

export function socialIcon(name: string): IconType {
  return ICONS[name.toLowerCase().replace(/[^a-z]/g, '')] ?? LuGlobe;
}

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
  size?: 'sm' | 'md';
}

export default function SocialLinks({ links, className = '', size = 'md' }: SocialLinksProps) {
  const box = size === 'sm' ? 'size-9' : 'size-10';
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links.map((link) => {
        const Icon = socialIcon(link.name);
        return (
          <li key={link.id ?? link.name}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              title={link.name}
              className={`${box} grid place-items-center rounded-full border border-line bg-white/[0.02] text-fg-muted transition-colors hover:border-line-strong hover:bg-white/[0.06] hover:text-fg`}
            >
              <Icon size={size === 'sm' ? 14 : 16} aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
