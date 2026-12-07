// src/components/crud/ProjectsManager.tsx

'use client';

import { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaTrash, FaTimes, FaImage } from 'react-icons/fa';
import { useDataManager } from '@/hooks/useDataManager';
import { Project, Metric } from '@/types';
import {
  SectionHeader,
  TextField,
  TextArea,
  NumberField,
  StringListEditor,
  AddButton,
  EmptyState,
  ManagerSkeleton,
} from './fields';
import { ImageUpload } from './ImageUpload';

const blankProject = (): Omit<Project, 'id'> => ({
  order: 0,
  slug: '',
  title: '',
  category: '',
  year: '',
  image: '',
  description: '',
  fullDescription: '',
  problem: '',
  solution: '',
  techStack: [],
  metrics: [],
  images: [],
  video: '',
  githubUrl: '',
  demoUrl: '',
});

export function ProjectsManager() {
  const { data, addItem, updateItem, deleteItem } = useDataManager();
  const projects = data?.projects;
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  if (!projects) return <ManagerSkeleton />;

  const toggle = (id: number) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handleAdd = () => {
    const id = addItem('projects', { ...blankProject(), order: projects.length + 1 });
    setExpanded((prev) => new Set(prev).add(id));
  };

  const set = (id: number, patch: Partial<Project>) => updateItem('projects', id, patch);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Projects"
        subtitle="Your portfolio case studies"
        action={<AddButton label="Add Project" onClick={handleAdd} />}
      />

      {projects.length === 0 ? (
        <EmptyState message="No projects yet. Click “Add Project” to create one." />
      ) : (
        <div className="space-y-3">
          {projects.map((project: Project) => {
            const isOpen = expanded.has(project.id);
            return (
              <div key={project.id} className="bg-white/5 border border-border rounded-xl overflow-hidden">
                {/* Header row */}
                <div className="flex items-center gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => toggle(project.id)}
                    className="flex-1 flex items-center gap-3 text-left min-w-0"
                  >
                    {project.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.image}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-border"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-white/5 border border-border flex items-center justify-center flex-shrink-0">
                        <FaImage className="w-4 h-4 text-muted" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-heading truncate">
                        {project.title || 'Untitled project'}
                      </p>
                      <p className="text-xs text-muted truncate">
                        {project.category || 'No category'} · order {project.order}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteItem('projects', project.id)}
                    className="p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-500/10 transition-all"
                    title="Delete project"
                    aria-label="Delete project"
                  >
                    <FaTrash className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(project.id)}
                    className="p-2 rounded-lg text-muted hover:text-cyan transition-all"
                    aria-label={isOpen ? 'Collapse' : 'Expand'}
                  >
                    {isOpen ? <FaChevronUp className="w-4 h-4" /> : <FaChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {/* Editor */}
                {isOpen && (
                  <div className="p-4 pt-0 space-y-4 border-t border-border">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                      <TextField label="Title" value={project.title} onChange={(v) => set(project.id, { title: v })} />
                      <TextField
                        label="Slug"
                        value={project.slug}
                        onChange={(v) => set(project.id, { slug: v })}
                        placeholder="project-name"
                        hint="Used in the URL /projects/[slug]"
                      />
                      <TextField label="Category" value={project.category} onChange={(v) => set(project.id, { category: v })} />
                      <TextField label="Year" value={project.year} onChange={(v) => set(project.id, { year: v })} />
                    </div>

                    <NumberField
                      label="Order (1 = featured / shown first)"
                      value={project.order}
                      onChange={(v) => set(project.id, { order: v })}
                    />

                    <ImageUpload
                      label="Main Image"
                      value={project.image}
                      onChange={(v) => set(project.id, { image: v })}
                      folder="portfolio/projects"
                      aspect="16 / 9"
                    />

                    <TextField
                      label="Short Description"
                      value={project.description}
                      onChange={(v) => set(project.id, { description: v })}
                    />
                    <TextArea
                      label="Full Description"
                      value={project.fullDescription}
                      onChange={(v) => set(project.id, { fullDescription: v })}
                      rows={3}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <TextArea label="Problem" value={project.problem} onChange={(v) => set(project.id, { problem: v })} rows={2} />
                      <TextArea label="Solution" value={project.solution} onChange={(v) => set(project.id, { solution: v })} rows={2} />
                    </div>

                    <StringListEditor
                      label="Tech Stack"
                      values={project.techStack}
                      onChange={(v) => set(project.id, { techStack: v })}
                      placeholder="Python, TensorFlow…"
                    />

                    <MetricsEditor
                      metrics={project.metrics}
                      onChange={(metrics) => set(project.id, { metrics })}
                    />

                    <GalleryEditor
                      images={project.images}
                      onChange={(images) => set(project.id, { images })}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <TextField
                        label="GitHub URL"
                        type="url"
                        value={project.githubUrl || ''}
                        onChange={(v) => set(project.id, { githubUrl: v })}
                        placeholder="https://github.com/…"
                      />
                      <TextField
                        label="Demo URL"
                        type="url"
                        value={project.demoUrl || ''}
                        onChange={(v) => set(project.id, { demoUrl: v })}
                        placeholder="https://…"
                      />
                    </div>

                    <TextField
                      label="Video URL (YouTube)"
                      type="url"
                      value={project.video || ''}
                      onChange={(v) => set(project.id, { video: v })}
                      placeholder="https://www.youtube.com/embed/…"
                      hint="Videos are not uploaded — paste a YouTube embed URL."
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Metrics (label/value pairs) ──────────────────────────────────
function MetricsEditor({
  metrics,
  onChange,
}: {
  metrics: Metric[];
  onChange: (metrics: Metric[]) => void;
}) {
  const update = (index: number, patch: Partial<Metric>) =>
    onChange(metrics.map((m, i) => (i === index ? { ...m, ...patch } : m)));
  const remove = (index: number) => onChange(metrics.filter((_, i) => i !== index));
  const add = () => onChange([...metrics, { label: '', value: '' }]);

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-medium text-muted">Metrics</label>
        <button
          type="button"
          onClick={add}
          className="text-xs text-cyan hover:text-cyan/80 transition-colors"
        >
          + Add metric
        </button>
      </div>
      <div className="space-y-2">
        {metrics.map((metric, i) => (
          <div key={i} className="flex gap-2 items-center">
            <input
              type="text"
              value={metric.label}
              onChange={(e) => update(i, { label: e.target.value })}
              placeholder="Label (e.g. Accuracy)"
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-border focus:border-cyan/60 focus:outline-none transition-all text-text placeholder-muted"
            />
            <input
              type="text"
              value={metric.value}
              onChange={(e) => update(i, { value: e.target.value })}
              placeholder="Value (e.g. 98.2%)"
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-border focus:border-cyan/60 focus:outline-none transition-all text-text placeholder-muted"
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="p-2 rounded-lg text-muted hover:text-red-400 hover:bg-red-500/10 transition-all flex-shrink-0"
              aria-label="Remove metric"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Gallery (array of image URLs, each Cloudinary-uploadable) ─────
function GalleryEditor({
  images,
  onChange,
}: {
  images: string[];
  onChange: (images: string[]) => void;
}) {
  const remove = (index: number) => onChange(images.filter((_, i) => i !== index));
  const append = (url: string) => {
    if (url) onChange([...images, url]);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-muted mb-1.5">Gallery Images</label>
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {images.map((img, i) => (
            <div key={`${img}-${i}`} className="relative w-20 h-20 rounded-lg overflow-hidden border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => remove(i)}
                className="absolute top-0.5 right-0.5 p-1 rounded-md bg-black/60 text-white hover:bg-red-500/80 transition-colors"
                aria-label="Remove gallery image"
              >
                <FaTimes className="w-2.5 h-2.5" />
              </button>
            </div>
          ))}
        </div>
      )}
      {/* Empty-valued uploader that appends on each successful upload */}
      <ImageUpload
        label=""
        value=""
        onChange={append}
        folder="portfolio/projects/gallery"
        aspect="16 / 9"
      />
    </div>
  );
}
