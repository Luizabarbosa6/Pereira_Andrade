"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useScrollLock } from "@/hooks/useScrollLock";

interface DialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  /** id do elemento que dá o nome ao diálogo (normalmente o título). */
  readonly labelledBy: string;
  readonly closeLabel?: string;
  readonly children: ReactNode;
}

export function Dialog({
  open,
  onClose,
  labelledBy,
  closeLabel = "Fechar",
  children,
}: DialogProps) {
  useScrollLock(open);

  return (
    <AnimatePresence>
      {open ? (
        <DialogPanel key="dialog" onClose={onClose} labelledBy={labelledBy} closeLabel={closeLabel}>
          {children}
        </DialogPanel>
      ) : null}
    </AnimatePresence>
  );
}

type DialogPanelProps = Omit<DialogProps, "open">;

function DialogPanel({ onClose, labelledBy, closeLabel, children }: DialogPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.2;

  useFocusTrap(panelRef, onClose);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration }}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className="relative flex max-h-[88vh] w-full max-w-lg flex-col rounded-3xl bg-[#FDFCFA] shadow-float outline-none"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        transition={{ duration }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-navy"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
        <div className="overflow-y-auto overscroll-contain p-6 pt-7 sm:p-8">{children}</div>
      </motion.div>
    </div>,
    document.body,
  );
}
