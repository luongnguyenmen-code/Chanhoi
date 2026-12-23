import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Crosshair, Sparkles, Cpu } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const TABS = [
  {
    id: 'blog',
    label: 'Nhật ký / Blog',
    shortLabel: 'Blog',
    icon: BookOpen,
    count: siteConfig.blogPosts.length,
  },
  {
    id: 'loadout',
    label: 'Loadout',
    shortLabel: 'Loadout',
    icon: Crosshair,
    count: siteConfig.loadout.crosshairs.length,
  },
  {
    id: 'pc',
    label: 'Cấu hình PC',
    shortLabel: 'PC Specs',
    icon: Cpu,
    count: siteConfig.pcSpecs.core.length + siteConfig.pcSpecs.monitors.length,
  },
  {
    id: 'gallery',
    label: 'Highlights',
    shortLabel: 'Gallery',
    icon: Sparkles,
    count: siteConfig.gallery.length,
  },
];

export default function NavigationTabs({ activeTab, onChange }) {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-2xl justify-center">
      <div
        role="tablist"
        aria-label="Mục nội dung chính"
        className="glass-panel grid w-full grid-cols-2 gap-1.5 rounded-2xl p-1.5 sm:grid-cols-4"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`relative flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:px-3 sm:text-sm ${
                isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-section-pill"
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                  }}
                />
              )}
              <Icon
                className={`relative z-10 h-4 w-4 shrink-0 ${
                  isActive ? 'text-[var(--accent-primary)]' : ''
                }`}
              />
              <span className="relative z-10 hidden font-display sm:inline">{tab.label}</span>
              <span className="relative z-10 font-display sm:hidden">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
