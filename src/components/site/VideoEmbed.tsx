// src/components/site/VideoEmbed.tsx

'use client';

import { useState } from 'react';
import { LuPlay } from 'react-icons/lu';

interface VideoEmbedProps {
  src: string;
  title: string;
  /** YouTube id, when the video is on YouTube. */
  youTubeId: string | null;
}

/**
 * Click-to-load player: shows a lightweight poster and only loads the YouTube
 * player (~1 MB of scripts) when the visitor asks for it.
 */
export default function VideoEmbed({ src, title, youTubeId }: VideoEmbedProps) {
  const [active, setActive] = useState(!youTubeId);

  const embedSrc = youTubeId
    ? `https://www.youtube-nocookie.com/embed/${youTubeId}?autoplay=1&rel=0`
    : src;

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-surface">
      {active ? (
        <iframe
          src={embedSrc}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 grid size-full place-items-center"
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${youTubeId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover opacity-70 transition-opacity duration-300 group-hover:opacity-90"
          />
          <span className="relative grid size-16 place-items-center rounded-full bg-fg text-bg shadow-2xl transition-transform duration-300 group-hover:scale-110">
            <LuPlay size={24} className="translate-x-0.5" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
