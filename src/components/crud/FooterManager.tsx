// src/components/crud/FooterManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { FooterData } from '@/types';
import { SectionHeader, TextField, TextArea, NumberField, ManagerSkeleton } from './fields';

export function FooterManager() {
  const { data, updateSection } = useDataManager();
  const footer = data?.footer;

  if (!footer) return <ManagerSkeleton />;

  const setBrand = (patch: Partial<FooterData['brand']>) =>
    updateSection('footer', { ...footer, brand: { ...footer.brand, ...patch } });
  const setCopyright = (patch: Partial<FooterData['copyright']>) =>
    updateSection('footer', { ...footer, copyright: { ...footer.copyright, ...patch } });

  return (
    <div className="space-y-6">
      <SectionHeader title="Footer" subtitle="Brand and copyright shown site-wide" />

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Brand Name" value={footer.brand.name} onChange={(name) => setBrand({ name })} />
          <TextField label="Tagline" value={footer.brand.tagline} onChange={(tagline) => setBrand({ tagline })} />
        </div>
        <TextArea
          label="Brand Description"
          value={footer.brand.description}
          onChange={(description) => setBrand({ description })}
          rows={3}
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <NumberField
            label="Copyright Year"
            value={footer.copyright.year}
            onChange={(year) => setCopyright({ year })}
          />
          <TextField
            label="Copyright Name"
            value={footer.copyright.name}
            onChange={(name) => setCopyright({ name })}
          />
          <TextField
            label="Copyright Text"
            value={footer.copyright.text}
            onChange={(text) => setCopyright({ text })}
            placeholder="All Rights Reserved"
          />
        </div>
      </div>
    </div>
  );
}
