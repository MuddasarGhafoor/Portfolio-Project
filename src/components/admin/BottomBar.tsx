// src/components/admin/BottomBar.tsx

'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSave, FaUndo, FaCheckCircle, FaExclamationTriangle, FaSpinner } from 'react-icons/fa';
import { useDataContext } from '@/context/DataContext';
import { FullData } from '@/types';
import ConfirmationModal from './ConfirmationModal';

// Map each data.json section to the admin page that edits it, so the bar can
// report unsaved changes at the page level ("Home, About, Projects").
const SECTION_TO_PAGE: Record<keyof FullData, string> = {
  hero: 'Home',
  socialLinks: 'Home',
  stats: 'Home',
  footer: 'Home',
  about: 'About',
  testimonials: 'About',
  projects: 'Projects',
  services: 'Services',
  journey: 'Journey',
  contact: 'Contact',
  faqs: 'Contact',
};

export default function BottomBar() {
  const { isDirty, dirtySectionKeys, isSaving, error, saveAll, revertAll } = useDataContext();
  const [showConfirmSave, setShowConfirmSave] = useState(false);
  const [showConfirmRevert, setShowConfirmRevert] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Distinct pages that currently have unsaved changes.
  const dirtyPages = useMemo(() => {
    const pages = new Set<string>();
    dirtySectionKeys.forEach((key) => pages.add(SECTION_TO_PAGE[key]));
    return Array.from(pages);
  }, [dirtySectionKeys]);

  // Auto-dismiss the success message after a few seconds.
  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), 4000);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const handleSave = async () => {
    setShowConfirmSave(false);
    const ok = await saveAll();
    if (ok) setShowSuccess(true);
    // On failure, `error` from context drives the error state below.
  };

  const handleRevert = () => {
    setShowConfirmRevert(false);
    revertAll();
  };

  // Derive the current visual state.
  const state: 'hidden' | 'saving' | 'success' | 'error' | 'dirty' = isSaving
    ? 'saving'
    : error
    ? 'error'
    : showSuccess
    ? 'success'
    : isDirty
    ? 'dirty'
    : 'hidden';

  if (state === 'hidden') return null;

  return (
    <>
      <AnimatePresence>
        <motion.div
          key="bottom-bar"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-64 right-0 z-40 px-4 py-3"
          style={{
            background: 'linear-gradient(135deg, rgba(4,5,46,0.95) 0%, rgba(20,22,78,0.95) 100%)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 -10px 40px rgba(0,0,0,0.3)',
          }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
            {/* Left: status message */}
            <div className="flex items-center gap-3 flex-1 min-w-[200px]">
              {state === 'saving' && (
                <>
                  <FaSpinner className="w-5 h-5 text-cyan animate-spin" />
                  <span className="text-text-soft text-sm">Saving all changes…</span>
                </>
              )}

              {state === 'dirty' && (
                <>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse flex-shrink-0" />
                  <span className="text-text-soft text-sm">
                    You have unsaved changes in{' '}
                    <span className="text-yellow-400 font-medium">{dirtyPages.join(', ')}</span>
                  </span>
                </>
              )}

              {state === 'success' && (
                <>
                  <FaCheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 text-sm font-medium">
                    All changes saved successfully.
                  </span>
                </>
              )}

              {state === 'error' && (
                <>
                  <FaExclamationTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <span className="text-red-400 text-sm">
                    {error || 'Failed to save changes. Please check your connection and retry.'}
                  </span>
                </>
              )}
            </div>

            {/* Right: actions */}
            {(state === 'dirty' || state === 'error') && (
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => setShowConfirmRevert(true)}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-border text-muted hover:text-text hover:bg-white/10 transition-all text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaUndo className="w-4 h-4" />
                  Revert All
                </button>

                <button
                  onClick={() => setShowConfirmSave(true)}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan to-primary text-white hover:shadow-lg hover:shadow-cyan/20 transition-all text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaSave className="w-4 h-4" />
                  {state === 'error' ? 'Retry Save' : 'Save All Changes'}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <ConfirmationModal
        isOpen={showConfirmSave}
        onClose={() => setShowConfirmSave(false)}
        onConfirm={handleSave}
        title="Save all changes?"
        description={`This will publish your pending changes${
          dirtyPages.length ? ` in ${dirtyPages.join(', ')}` : ''
        } to the live site. Continue?`}
        confirmText="Save All"
        cancelText="Cancel"
        type="info"
        isLoading={isSaving}
      />

      <ConfirmationModal
        isOpen={showConfirmRevert}
        onClose={() => setShowConfirmRevert(false)}
        onConfirm={handleRevert}
        title="Discard all changes?"
        description="All unsaved changes across every page will be discarded and restored to the last saved version. This cannot be undone."
        confirmText="Discard Changes"
        cancelText="Keep Editing"
        type="danger"
      />
    </>
  );
}
