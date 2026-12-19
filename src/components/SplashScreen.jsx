import React, { useEffect, useState } from'react';
import { motion, AnimatePresence } from'framer-motion';
import { Headphones, Sparkles } from'lucide-react';
import { siteConfig } from'../config/siteConfig';

export default function SplashScreen({ visible, onEnter }) {
  const phrases = siteConfig.splash.phrases;
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;
    const chars = Array.from(phrases[phraseIdx] ||'click to enter...');
    const displayedChars = Array.from(displayed);
    let timeout;

    if (!deleting && displayedChars.length < chars.length) {
      timeout = setTimeout(() => {
        setDisplayed(chars.slice(0, displayedChars.length + 1).join(''));
      }, 60);
    } else if (!deleting && displayedChars.length === chars.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && displayedChars.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(chars.slice(0, displayedChars.length - 1).join(''));
      }, 32);
    } else if (deleting && displayedChars.length === 0) {
      setDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIdx, phrases, visible]);

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (e) => {
      if (e.key ==='Enter' || e.key ===' ') {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onEnter]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={onEnter}
          role="button"
          tabIndex={0}
          aria-label="Click to enter website and start background music"
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#F5F4F0]/92 px-6 text-center backdrop-blur-xl select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-700 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>{siteConfig.splash.badgeText}</span>
            </div>

            <img
              src={siteConfig.profile.avatar}
              alt={siteConfig.profile.displayName}
              className="h-20 w-20 rounded-full border-2 object-cover object-top shadow-md"
              style={{ borderColor:'var(--accent-primary)' }}
            />

            <div className="min-h-[2.6rem] font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              <span>{displayed}</span>
              <span
                className="ml-1 inline-block h-6 w-[2.5px] translate-y-0.5"
                style={{ backgroundColor:'var(--accent-primary)' }}
              />
            </div>

            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-slate-700 sm:text-sm">
              <Headphones className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>{siteConfig.splash.subtitle}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
