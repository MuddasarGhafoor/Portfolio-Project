// src/components/crud/ServicesManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { Service } from '@/types';
import {
  SectionHeader,
  TextField,
  TextArea,
  StringListEditor,
  ItemCard,
  AddButton,
  EmptyState,
  ManagerSkeleton,
} from './fields';

export function ServicesManager() {
  const { data, addItem, updateItem, deleteItem } = useDataManager();
  const services = data?.services;

  if (!services) return <ManagerSkeleton />;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Services"
        subtitle="What you offer"
        action={
          <AddButton
            label="Add Service"
            onClick={() =>
              addItem('services', { title: '', description: '', techStack: [], featured: false })
            }
          />
        }
      />

      {services.length === 0 ? (
        <EmptyState message="No services yet. Click “Add Service” to create one." />
      ) : (
        <div className="space-y-3">
          {services.map((service: Service) => (
            <ItemCard key={service.id} onDelete={() => deleteItem('services', service.id)}>
              <div className="space-y-3">
                <TextField
                  label="Title"
                  value={service.title}
                  onChange={(title) => updateItem('services', service.id, { title })}
                />
                <TextArea
                  label="Description"
                  value={service.description}
                  onChange={(description) => updateItem('services', service.id, { description })}
                  rows={3}
                />
                <StringListEditor
                  label="Tech Stack"
                  values={service.techStack}
                  onChange={(techStack) => updateItem('services', service.id, { techStack })}
                  placeholder="Python, TensorFlow…"
                />
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={service.featured}
                    onChange={(e) => updateItem('services', service.id, { featured: e.target.checked })}
                    className="w-4 h-4 rounded accent-cyan"
                  />
                  <span className="text-sm text-muted">Featured service</span>
                </label>
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );
}
