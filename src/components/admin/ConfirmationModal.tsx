// src/components/admin/ConfirmationModal.tsx

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExclamationTriangle, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';

type ModalType = 'warning' | 'success' | 'info' | 'danger';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  type?: ModalType;
  isLoading?: boolean;
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning',
  isLoading = false,
}: ConfirmationModalProps) {
  // Icon and color mapping
  const getIcon = () => {
    switch (type) {
      case 'warning':
        return <FaExclamationTriangle className="w-8 h-8 text-yellow-400" />;
      case 'danger':
        return <FaExclamationTriangle className="w-8 h-8 text-red-400" />;
      case 'success':
        return <FaCheckCircle className="w-8 h-8 text-green-400" />;
      case 'info':
        return <FaInfoCircle className="w-8 h-8 text-cyan-400" />;
      default:
        return <FaExclamationTriangle className="w-8 h-8 text-yellow-400" />;
    }
  };

  const getIconBg = () => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-500/10 border-yellow-500/20';
      case 'danger':
        return 'bg-red-500/10 border-red-500/20';
      case 'success':
        return 'bg-green-500/10 border-green-500/20';
      case 'info':
        return 'bg-cyan-500/10 border-cyan-500/20';
      default:
        return 'bg-yellow-500/10 border-yellow-500/20';
    }
  };

  const getConfirmButtonClass = () => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/30 hover:border-yellow-500/50';
      case 'danger':
        return 'bg-red-500/20 border-red-500/30 text-red-400 hover:bg-red-500/30 hover:border-red-500/50';
      case 'success':
        return 'bg-green-500/20 border-green-500/30 text-green-400 hover:bg-green-500/30 hover:border-green-500/50';
      case 'info':
        return 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/30 hover:border-cyan-500/50';
      default:
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/30 hover:border-yellow-500/50';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-md px-4"
          >
            <div
              className="relative rounded-2xl p-6 md:p-8"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                disabled={isLoading}
                className="absolute top-4 right-4 p-1 rounded-lg text-muted hover:text-text hover:bg-white/5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaTimes className="w-5 h-5" />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className={`w-16 h-16 rounded-full ${getIconBg()} border flex items-center justify-center`}>
                  {getIcon()}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-heading text-center mb-2">
                {title}
              </h3>

              {/* Description */}
              <p className="text-text-soft text-sm text-center mb-6">
                {description}
              </p>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  disabled={isLoading}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-border text-text hover:bg-white/10 transition-all duration-300 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {cancelText}
                </button>
                <button
                  onClick={onConfirm}
                  disabled={isLoading}
                  className={`flex-1 px-4 py-2.5 rounded-xl border transition-all duration-300 text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${getConfirmButtonClass()}`}
                >
                  {isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full"
                      />
                      Loading...
                    </>
                  ) : (
                    confirmText
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}