'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

import ContactForm from './enquiry';

const ease = [0.22, 1, 0.36, 1] as const;

type EnquiryModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function EnquiryModal({ open, onClose }: EnquiryModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close enquiry popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.2,
            }}
            onClick={onClose}
            className="fixed inset-0 z-200 bg-[#173c70]/40 backdrop-blur-sm"
          />

          {/* Modal wrapper */}
          <div className="fixed inset-0 z-201 flex items-center justify-center p-3 sm:p-5 lg:p-8">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-modal-title"
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 24,
                      scale: 0.98,
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: 0,
                      y: 16,
                      scale: 0.98,
                    }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                ease,
              }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[calc(100dvh-24px)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_25px_80px_rgba(23,60,112,0.22)] sm:max-h-[calc(100dvh-40px)] lg:max-h-[calc(100dvh-64px)]"
            >
              {/* Header */}
              <div className="flex shrink-0 items-center justify-between border-b border-[#e9dfd5] px-5 py-4 sm:px-7 sm:py-5 lg:px-8">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#bd8b55] uppercase sm:text-[11px]">
                    Infinium Realty
                  </p>

                  <h2
                    id="enquiry-modal-title"
                    className="mt-1 text-xl font-semibold text-[#173c70] sm:text-2xl"
                  >
                    Make an Enquiry
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close enquiry popup"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#173c70] transition-colors duration-200 hover:bg-[#173c70]/5 hover:text-[#c18a45] sm:h-10 sm:w-10"
                >
                  <X size={20} strokeWidth={1.8} />
                </button>
              </div>

              {/* Scrollable form area */}
              <div className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7">
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
