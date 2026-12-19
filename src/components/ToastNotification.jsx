import React from'react';
import { motion, AnimatePresence } from'framer-motion';
import { CheckCircle2 } from'lucide-react';

export default function ToastNotification({ toast }) {
  return (
    <div className="pointer-events-none fixed left-1/2 top-5 z-[90] -translate-x-1/2 px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium text-slate-900"
            style={{ borderColor:'var(--accent-border)' }}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <span className="whitespace-nowrap">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
