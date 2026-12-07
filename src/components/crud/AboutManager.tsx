// src/components/crud/AboutManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { AboutData, Achievement } from '@/types';
import { nextId } from '@/lib/utils';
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

export function AboutManager() {
  const { data, updateSection } = useDataManager();
  const about = data?.about;

  if (!about) return <ManagerSkeleton />;

  const set = (patch: Partial<AboutData>) => updateSection('about', { ...about, ...patch });

  const addAchievement = () =>
    set({
      achievements: [
        ...about.achievements,
        { id: nextId(about.achievements), name: '', description: '' },
      ],
    });

  const updateAchievement = (id: number, patch: Partial<Achievement>) =>
    set({
      achievements: about.achievements.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    });

  const removeAchievement = (id: number) =>
    set({ achievements: about.achievements.filter((a) => a.id !== id) });

  return (
    <div className="space-y-8">
      <SectionHeader title="About Section" subtitle="Your about page content" />

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Title" value={about.title} onChange={(title) => set({ title })} />
          <TextField label="Subtitle" value={about.subtitle} onChange={(subtitle) => set({ subtitle })} />
        </div>

        <TextArea
          label="Paragraphs (one per line)"
          value={about.paragraphs.join('\n')}
          onChange={(v) => set({ paragraphs: v.split('\n').map((p) => p.replace(/\r$/, '')).filter((p) => p.trim()) })}
          rows={5}
          hint="Each non-empty line becomes a separate paragraph."
        />

        <StringListEditor
          label="Focus Areas"
          values={about.focusAreas}
          onChange={(focusAreas) => set({ focusAreas })}
          placeholder="Machine Learning, Computer Vision…"
        />
      </div>

      {/* Achievements */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-heading">Achievements</h3>
          <AddButton label="Add Achievement" onClick={addAchievement} />
        </div>

        {about.achievements.length === 0 ? (
          <EmptyState message="No achievements yet." />
        ) : (
          <div className="space-y-3">
            {about.achievements.map((a) => (
              <ItemCard key={a.id} onDelete={() => removeAchievement(a.id)}>
                <div className="space-y-3">
                  <TextField
                    label="Name"
                    value={a.name}
                    onChange={(name) => updateAchievement(a.id, { name })}
                    placeholder="Published Research"
                  />
                  <TextArea
                    label="Description"
                    value={a.description}
                    onChange={(description) => updateAchievement(a.id, { description })}
                    rows={2}
                  />
                </div>
              </ItemCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
