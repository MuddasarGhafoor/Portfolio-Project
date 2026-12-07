// src/components/crud/TestimonialsManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { Testimonial } from '@/types';
import {
  SectionHeader,
  TextField,
  TextArea,
  ItemCard,
  AddButton,
  EmptyState,
  ManagerSkeleton,
} from './fields';

export function TestimonialsManager() {
  const { data, addItem, updateItem, deleteItem } = useDataManager();
  const testimonials = data?.testimonials;

  if (!testimonials) return <ManagerSkeleton />;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Testimonials"
        subtitle="What people say about you"
        action={
          <AddButton
            label="Add Testimonial"
            onClick={() => addItem('testimonials', { name: '', role: '', line: '' })}
          />
        }
      />

      {testimonials.length === 0 ? (
        <EmptyState message="No testimonials yet. Click “Add Testimonial” to create one." />
      ) : (
        <div className="space-y-3">
          {testimonials.map((t: Testimonial) => (
            <ItemCard key={t.id} onDelete={() => deleteItem('testimonials', t.id)}>
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    label="Name"
                    value={t.name}
                    onChange={(name) => updateItem('testimonials', t.id, { name })}
                  />
                  <TextField
                    label="Role"
                    value={t.role}
                    onChange={(role) => updateItem('testimonials', t.id, { role })}
                    placeholder="CTO, Company"
                  />
                </div>
                <TextArea
                  label="Quote"
                  value={t.line}
                  onChange={(line) => updateItem('testimonials', t.id, { line })}
                  rows={2}
                />
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );
}
