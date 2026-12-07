// src/components/crud/StatsManager.tsx

'use client';

import { useDataManager } from '@/hooks/useDataManager';
import { Stat } from '@/types';
import {
  SectionHeader,
  TextField,
  NumberField,
  ItemCard,
  AddButton,
  EmptyState,
  ManagerSkeleton,
} from './fields';

export function StatsManager() {
  const { data, addItem, updateItem, deleteItem } = useDataManager();
  const stats = data?.stats;

  if (!stats) return <ManagerSkeleton />;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Stats"
        subtitle="The counters shown on your home page"
        action={
          <AddButton
            label="Add Stat"
            onClick={() => addItem('stats', { icon: '', label: '', value: 0 })}
          />
        }
      />

      {stats.length === 0 ? (
        <EmptyState message="No stats yet. Click “Add Stat” to create one." />
      ) : (
        <div className="space-y-3">
          {stats.map((stat: Stat) => (
            <ItemCard key={stat.id} onDelete={() => deleteItem('stats', stat.id)}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <TextField
                  label="Label"
                  value={stat.label}
                  onChange={(label) => updateItem('stats', stat.id, { label })}
                  placeholder="Years Experience"
                />
                <NumberField
                  label="Value"
                  value={stat.value}
                  onChange={(value) => updateItem('stats', stat.id, { value })}
                />
                <TextField
                  label="Icon (react-icons)"
                  value={stat.icon}
                  onChange={(icon) => updateItem('stats', stat.id, { icon })}
                  placeholder="FaBriefcase"
                />
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );
}
