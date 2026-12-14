// src/components/site/Hero.tsx

import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight, LuMapPin } from 'react-icons/lu';
import { content, displayName } from '@/lib/site';
import RoleRotator from './RoleRotator';
import SocialLinks from './SocialLinks';

export default function Hero() {
  const { hero, contact, socialLinks, stats } = content;
  const name = displayName(hero.name);
  const [first, ...rest] = name.split(' ');
  const [statA, statB] = stats;

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-40 md:pb-24">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="glow -top-48 left-[10%] h-96 w-[40rem] bg-brand/50" />
      <div aria-hidden className="glow top-40 -right-40 h-80 w-[28rem] bg-accent-2/30" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <p className="chip animate-fade-up px-3 py-1.5">
            <LuMapPin className="text-brand-ink" aria-hidden />
            Based in {contact.address}
          </p>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {first} <span className="text-gradient">{rest.join(' ')}</span>
          </h1>

          <p
            className="mt-5 animate-fade-up text-xl font-medium tracking-tight text-fg-muted sm:text-2xl"
            style={{ animationDelay: '60ms' }}
          >
            <RoleRotator roles={hero.roles} />
          </p>

          <p
            className="mx-auto mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-fg-muted sm:text-lg lg:mx-0"
            style={{ animationDelay: '120ms' }}
          >
            {hero.intro}
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            style={{ animationDelay: '180ms' }}
          >
            <Link href={hero.primaryCta.link} className="btn btn-primary w-full sm:w-auto">
              {hero.primaryCta.text}
              <LuArrowRight className="arrow" aria-hidden />
            </Link>
            <Link href={hero.secondaryCta.link} className="btn btn-secondary w-full sm:w-auto">
              {hero.secondaryCta.text}
            </Link>
          </div>

          <div
            className="mt-10 flex animate-fade-up justify-center lg:justify-start"
            style={{ animationDelay: '240ms' }}
          >
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[22rem] animate-fade-in sm:max-w-sm lg:max-w-none">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-brand/30 via-transparent to-accent-2/25 blur-2xl"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgb(139_124_255/0.35),transparent_65%)]"
            />
            <Image
              src={hero.profileImage}
              alt={`Portrait of ${name}`}
              fill
              preload
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
              className="object-cover object-top"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
          </div>

          {statA && (
            <div className="card absolute -left-3 bottom-8 px-4 py-3 shadow-2xl shadow-black/40 light:shadow-black/10 backdrop-blur sm:-left-6 xl:-left-10">
              <p className="text-2xl font-semibold tracking-tight text-fg">{statA.value}+</p>
              <p className="text-xs text-fg-muted">{statA.label}</p>
            </div>
          )}
          {statB && (
            <div className="card absolute -right-3 top-10 px-4 py-3 shadow-2xl shadow-black/40 light:shadow-black/10 backdrop-blur sm:-right-6 xl:-right-10">
              <p className="text-2xl font-semibold tracking-tight text-fg">{statB.value}+</p>
              <p className="text-xs text-fg-muted">{statB.label}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
