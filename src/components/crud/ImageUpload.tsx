// src/components/crud/ImageUpload.tsx

'use client';

import { useRef, useState, DragEvent } from 'react';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaSpinner, FaTimes, FaLink, FaExclamationCircle } from 'react-icons/fa';

interface ImageUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  /** Aspect ratio for the preview box, e.g. '16 / 9'. Defaults to '1 / 1'. */
  aspect?: string;
}

/**
 * Drag-and-drop (or click) image uploader backed by Cloudinary.
 *
 * On drop/select the file is POSTed to /api/admin/cloudinary/upload and the
 * returned secure URL is written straight into `onChange` (which feeds the
 * global data state). A collapsible "paste a URL" fallback is kept so existing
 * URL data keeps working and external images can still be referenced.
 */
export function ImageUpload({ label, value, onChange, folder = 'portfolio', aspect = '1 / 1' }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const upload = async (file: File) => {
    setError(null);
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const res = await fetch('/api/admin/cloudinary/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.message || 'Upload failed');
      }
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (file) upload(file);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (!isUploading) handleFiles(e.dataTransfer.files);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-medium text-muted">{label}</label>
        <button
          type="button"
          onClick={() => setShowUrlInput((v) => !v)}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-cyan transition-colors"
        >
          <FaLink className="w-3 h-3" />
          {showUrlInput ? 'Hide URL' : 'Paste URL'}
        </button>
      </div>

      <div className="flex gap-4 items-start">
        {/* Preview */}
        {value && (
          <div
            className="relative flex-shrink-0 w-28 rounded-xl overflow-hidden border border-border bg-white/5"
            style={{ aspectRatio: aspect }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt={label} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute top-1 right-1 p-1 rounded-md bg-black/60 text-white hover:bg-red-500/80 transition-colors"
              title="Remove image"
              aria-label="Remove image"
            >
              <FaTimes className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Dropzone */}
        <div
          onClick={() => !isUploading && inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          className={`flex-1 cursor-pointer rounded-xl border-2 border-dashed transition-all px-4 py-6 text-center ${
            isDragging
              ? 'border-cyan bg-cyan/10'
              : 'border-border bg-white/5 hover:border-cyan/40 hover:bg-white/[0.07]'
          } ${isUploading ? 'pointer-events-none opacity-70' : ''}`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          {isUploading ? (
            <div className="flex items-center justify-center gap-2 text-cyan text-sm">
              <FaSpinner className="w-4 h-4 animate-spin" />
              Uploading…
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 text-muted">
              <FaCloudUploadAlt className="w-6 h-6 text-cyan/80" />
              <span className="text-sm">
                <span className="text-cyan font-medium">Click to upload</span> or drag & drop
              </span>
              <span className="text-xs">PNG, JPG, WEBP, GIF or SVG · up to 10 MB</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
          <FaExclamationCircle className="w-3 h-3" />
          {error}
        </p>
      )}

      {showUrlInput && (
        <motion.input
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://… or /local-path.png"
          className="w-full mt-2 px-4 py-2.5 rounded-xl bg-white/5 border border-border focus:border-cyan/60 focus:outline-none transition-all text-text placeholder-muted text-sm"
        />
      )}
    </div>
  );
}
