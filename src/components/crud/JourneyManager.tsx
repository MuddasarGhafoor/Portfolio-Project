// src/components/crud/JourneyManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { JourneyItem, JourneyData } from '@/types';
import { nextId } from '@/lib/utils';
import { TextField, ItemCard, AddButton, EmptyState, ManagerSkeleton } from './fields';

type SectionType = 'experience' | 'education';

export function JourneyManager() {
  const { data, updateSection } = useDataManager();
  const journey = data?.journey;

  if (!journey) return <ManagerSkeleton />;

  const setJourney = (patch: Partial<JourneyData>) =>
    updateSection('journey', { ...journey, ...patch });

  // Each operation explicitly targets its own list, so editing an education item
  // can never accidentally mutate the experience list (the previous bug).
  const addItem = (type: SectionType) =>
    setJourney({
      [type]: [...journey[type], { id: nextId(journey[type]), title: '', institute: '', date: '' }],
    } as Partial<JourneyData>);

  const updateItem = (type: SectionType, id: number, patch: Partial<JourneyItem>) =>
    setJourney({
      [type]: journey[type].map((i) => (i.id === id ? { ...i, ...patch } : i)),
    } as Partial<JourneyData>);

  const removeItem = (type: SectionType, id: number) =>
    setJourney({ [type]: journey[type].filter((i) => i.id !== id) } as Partial<JourneyData>);

  const renderList = (type: SectionType, heading: string) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-heading">{heading}</h3>
        <AddButton label={`Add ${heading}`} onClick={() => addItem(type)} />
      </div>

      {journey[type].length === 0 ? (
        <EmptyState message={`No ${heading.toLowerCase()} entries yet.`} />
      ) : (
        <div className="space-y-3">
          {journey[type].map((item) => (
            <ItemCard key={item.id} onDelete={() => removeItem(type, item.id)}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <TextField
                  label="Title"
                  value={item.title}
                  onChange={(title) => updateItem(type, item.id, { title })}
                  placeholder="Senior AI Engineer"
                />
                <TextField
                  label="Institute / Company"
                  value={item.institute}
                  onChange={(institute) => updateItem(type, item.id, { institute })}
                />
                <TextField
                  label="Date / Period"
                  value={item.date}
                  onChange={(date) => updateItem(type, item.id, { date })}
                  placeholder="2022 - Present"
                />
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-heading">Journey</h2>
        <p className="text-text-soft text-sm">Your experience and education timeline</p>
      </div>
      {renderList('experience', 'Experience')}
      {renderList('education', 'Education')}
    </div>
  );
}
