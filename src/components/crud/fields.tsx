// src/components/crud/fields.tsx

'use client';

import { ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaTimes } from 'react-icons/fa';

const inputClass =
  'w-full px-4 py-2.5 rounded-xl bg-white/5 border border-border focus:border-cyan/60 focus:outline-none transition-all text-text placeholder-muted';

// ─── Section header ───────────────────────────────────────────────
export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-heading">{title}</h2>
        {subtitle && <p className="text-text-soft text-sm">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── Text field ───────────────────────────────────────────────────
export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
      {hint && <p className="text-xs text-muted mt-1">{hint}</p>}
    </div>
  );
}

// ─── Number field ─────────────────────────────────────────────────
export function NumberField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted mb-1.5">{label}</label>
      <input
        type="number"
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

// ─── Textarea field ───────────────────────────────────────────────
export function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted mb-1.5">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className={`${inputClass} resize-none`}
      />
      {hint && <p className="text-xs text-muted mt-1">{hint}</p>}
    </div>
  );
}

// ─── String list editor (chips + add input) ───────────────────────
export function StringListEditor({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState('');

  const add = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onChange([...values, trimmed]);
    setDraft('');
  };

  const remove = (index: number) => onChange(values.filter((_, i) => i !== index));

  return (
    <div>
      <label className="block text-sm font-medium text-muted mb-1.5">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
          placeholder={placeholder}
          className={inputClass}
        />
        <button
          type="button"
          onClick={add}
          className="px-4 py-2.5 rounded-xl bg-cyan/20 border border-cyan/30 text-cyan hover:bg-cyan/30 transition-all flex-shrink-0"
        >
          Add
        </button>
      </div>
      {values.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {values.map((value, i) => (
            <span
              key={`${value}-${i}`}
              className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10 border border-border text-sm text-text"
            >
              {value}
              <button
                type="button"
                onClick={() => remove(i)}
                className="text-red-400 hover:text-red-300"
                aria-label={`Remove ${value}`}
              >
                <FaTimes className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Item card (live-editable list row) ───────────────────────────
export function ItemCard({
  children,
  onDelete,
}: {
  children: ReactNode;
  onDelete: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-white/5 border border-border rounded-xl p-4 pr-12 hover:border-cyan/30 transition-all"
    >
      <button
        type="button"
        onClick={onDelete}
        className="absolute top-3 right-3 p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-500/10 transition-all"
        title="Delete"
        aria-label="Delete item"
      >
        <FaTrash className="w-4 h-4" />
      </button>
      {children}
    </motion.div>
  );
}

// ─── Add button ───────────────────────────────────────────────────
export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan/20 border border-cyan/30 text-cyan hover:bg-cyan/30 transition-all text-sm font-medium"
    >
      <FaPlus className="w-3.5 h-3.5" />
      {label}
    </motion.button>
  );
}

// ─── Empty state ──────────────────────────────────────────────────
export function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-8 text-muted text-sm border border-dashed border-border rounded-xl">
      {message}
    </div>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────
export function ManagerSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-7 w-40 rounded-lg bg-white/5" />
      <div className="h-4 w-64 rounded-lg bg-white/5" />
      <div className="h-24 rounded-xl bg-white/5" />
      <div className="h-24 rounded-xl bg-white/5" />
    </div>
  );
}
