// src/components/crud/ContactManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { ContactData } from '@/types';
import { SectionHeader, TextField, ManagerSkeleton } from './fields';

export function ContactManager() {
  const { data, updateSection } = useDataManager();
  const contact = data?.contact;

  if (!contact) return <ManagerSkeleton />;

  const set = (patch: Partial<ContactData>) => updateSection('contact', { ...contact, ...patch });

  return (
    <div className="space-y-6">
      <SectionHeader title="Contact Info" subtitle="Shown on your contact page" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Email" type="email" value={contact.email} onChange={(email) => set({ email })} />
        <TextField label="Phone" value={contact.phone} onChange={(phone) => set({ phone })} />
        <TextField label="Address" value={contact.address} onChange={(address) => set({ address })} />
        <TextField
          label="Response Time"
          value={contact.responseTime}
          onChange={(responseTime) => set({ responseTime })}
          placeholder="Response within 24 hours"
        />
      </div>
    </div>
  );
}
