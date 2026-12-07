// src/components/admin/JsonViewer.tsx

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCopy, FaCheck, FaDownload, FaEye, FaEyeSlash, FaCode } from 'react-icons/fa';

interface JsonViewerProps {
  data: any;
  isLoading: boolean;
  error: string | null;
}

export default function JsonViewer({ data, isLoading, error }: JsonViewerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!data) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-6 h-6 border-2 border-cyan/30 border-t-cyan rounded-full"
        />
        <span className="ml-3 text-sm text-muted">Fetching data from GitHub...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
        <p className="font-semibold">Error fetching data:</p>
        <p className="mt-1">{error}</p>
      </div>
    );
  }

  if (!data || typeof data !== 'object') {
    return (
      <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
        No data available
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* ─── CONTROLS ─── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <FaCode className="w-4 h-4 text-muted" />
          <span className="text-sm text-muted">data.json</span>
          <span className="text-xs text-muted bg-white/5 px-2 py-0.5 rounded-full">
            {Object.keys(data).length} sections
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-border hover:border-cyan/30 text-muted hover:text-cyan transition-all duration-300 text-sm"
          >
            {isVisible ? (
              <>
                <FaEyeSlash className="w-3.5 h-3.5" />
                Hide JSON
              </>
            ) : (
              <>
                <FaEye className="w-3.5 h-3.5" />
                Show JSON
              </>
            )}
          </button>
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-white/5 border border-border hover:border-cyan/30 text-muted hover:text-cyan transition-all duration-300"
            title="Copy to clipboard"
          >
            {copied ? <FaCheck className="w-3.5 h-3.5 text-green-400" /> : <FaCopy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 rounded-lg bg-white/5 border border-border hover:border-cyan/30 text-muted hover:text-cyan transition-all duration-300"
            title="Download JSON"
          >
            <FaDownload className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ─── JSON VIEWER ─── */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="relative rounded-xl bg-black/40 border border-border overflow-auto max-h-[500px]">
              <pre className="p-4 text-xs font-mono text-text-soft leading-relaxed whitespace-pre-wrap break-all">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── HIDDEN STATE ─── */}
      {!isVisible && (
        <div className="flex items-center justify-center py-6 rounded-xl bg-white/5 border border-border border-dashed">
          <p className="text-sm text-muted">
            👁️ Click <span className="text-cyan">"Show JSON"</span> to view the raw data
          </p>
        </div>
      )}
    </div>
  );
}