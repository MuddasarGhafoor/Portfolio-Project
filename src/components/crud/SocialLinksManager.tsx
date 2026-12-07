// src/components/crud/SocialLinksManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { SocialLink } from '@/types';
import { SectionHeader, TextField, ItemCard, AddButton, EmptyState, ManagerSkeleton } from './fields';

export function SocialLinksManager() {
  const { data, updateSection, addItem, updateItem, deleteItem } = useDataManager();
  const links = data?.socialLinks;

  if (!links) return <ManagerSkeleton />;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Social Links"
        subtitle="Links shown in your header and footer"
        action={<AddButton label="Add Link" onClick={() => addItem('socialLinks', { name: '', url: '' })} />}
      />

      {links.length === 0 ? (
        <EmptyState message="No social links yet. Click “Add Link” to create one." />
      ) : (
        <div className="space-y-3">
          {links.map((link: SocialLink) => (
            <ItemCard key={link.id} onDelete={() => deleteItem('socialLinks', link.id!)}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  label="Platform Name"
                  value={link.name}
                  onChange={(name) => updateItem('socialLinks', link.id!, { name })}
                  placeholder="LinkedIn, GitHub…"
                />
                <TextField
                  label="URL"
                  type="url"
                  value={link.url}
                  onChange={(url) => updateItem('socialLinks', link.id!, { url })}
                  placeholder="https://…"
                />
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );
}
