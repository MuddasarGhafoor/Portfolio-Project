// src/components/crud/HeroManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { HeroData } from '@/types';
import { SectionHeader, TextField, TextArea, StringListEditor, ManagerSkeleton } from './fields';
import { ImageUpload } from './ImageUpload';

export function HeroManager() {
  const { data, updateSection } = useDataManager();
  const hero = data?.hero;

  if (!hero) return <ManagerSkeleton />;

  const set = (patch: Partial<HeroData>) => updateSection('hero', { ...hero, ...patch });

  return (
    <div className="space-y-6">
      <SectionHeader title="Hero Section" subtitle="The headline area of your home page" />

      <div className="space-y-4">
        <TextField label="Name" value={hero.name} onChange={(name) => set({ name })} />

        <TextArea
          label="Introduction"
          value={hero.intro}
          onChange={(intro) => set({ intro })}
          rows={3}
        />

        <StringListEditor
          label="Roles"
          values={hero.roles}
          onChange={(roles) => set({ roles })}
          placeholder="AI Engineer, ML Expert…"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Primary CTA Text"
            value={hero.primaryCta.text}
            onChange={(text) => set({ primaryCta: { ...hero.primaryCta, text } })}
          />
          <TextField
            label="Primary CTA Link"
            value={hero.primaryCta.link}
            onChange={(link) => set({ primaryCta: { ...hero.primaryCta, link } })}
          />
          <TextField
            label="Secondary CTA Text"
            value={hero.secondaryCta.text}
            onChange={(text) => set({ secondaryCta: { ...hero.secondaryCta, text } })}
          />
          <TextField
            label="Secondary CTA Link"
            value={hero.secondaryCta.link}
            onChange={(link) => set({ secondaryCta: { ...hero.secondaryCta, link } })}
          />
        </div>

        <ImageUpload
          label="Profile Image"
          value={hero.profileImage}
          onChange={(profileImage) => set({ profileImage })}
          folder="portfolio/profile"
        />
      </div>
    </div>
  );
}
