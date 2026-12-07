// src/components/crud/FAQsManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { FAQ } from '@/types';
import {
  SectionHeader,
  TextField,
  TextArea,
  ItemCard,
  AddButton,
  EmptyState,
  ManagerSkeleton,
} from './fields';

export function FAQsManager() {
  const { data, addItem, updateItem, deleteItem } = useDataManager();
  const faqs = data?.faqs;

  if (!faqs) return <ManagerSkeleton />;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="FAQs"
        subtitle="Frequently asked questions on your contact page"
        action={
          <AddButton
            label="Add FAQ"
            onClick={() => addItem('faqs', { question: '', answer: '' })}
          />
        }
      />

      {faqs.length === 0 ? (
        <EmptyState message="No FAQs yet. Click “Add FAQ” to create one." />
      ) : (
        <div className="space-y-3">
          {faqs.map((faq: FAQ) => (
            <ItemCard key={faq.id} onDelete={() => deleteItem('faqs', faq.id)}>
              <div className="space-y-3">
                <TextField
                  label="Question"
                  value={faq.question}
                  onChange={(question) => updateItem('faqs', faq.id, { question })}
                />
                <TextArea
                  label="Answer"
                  value={faq.answer}
                  onChange={(answer) => updateItem('faqs', faq.id, { answer })}
                  rows={3}
                />
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );
}
