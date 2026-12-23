import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Monitor,
  HardDrive,
  CircuitBoard,
  MemoryStick,
  Fan,
  Zap,
  Box,
  Copy,
  Check,
  Layers,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const SPEC_ICONS = {
  cpu: Cpu,
  gpu: Layers,
  board: CircuitBoard,
  ram: MemoryStick,
  ssd: HardDrive,
  cooler: Fan,
  psu: Zap,
  case: Box,
};

export default function PcSpecsSection({ onCopy }) {
  const { pcSpecs } = siteConfig;
  const [copiedAll, setCopiedAll] = useState(false);

  if (!pcSpecs) return null;

  const handleCopyFullBuild = () => {
    const lines = [
      `Cấu hình PC của ${siteConfig.profile.displayName}:`,
      ...pcSpecs.core.map((item) => `- ${item.category}: ${item.name} (${item.detail})`),
      ...pcSpecs.monitors.map((m) => `- ${m.role}: ${m.name} (${m.specs})`),
    ].join('\n');

    onCopy(lines, 'Đã sao chép toàn bộ cấu hình PC!');
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Header & Copy Full Build Action */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Cấu Hình Máy Tính (PC Specs)
          </h2>
          <p className="mt-1 text-sm text-slate-700">{pcSpecs.summary}</p>
        </div>

        <button
          type="button"
          onClick={handleCopyFullBuild}
          className="inline-flex items-center justify-center gap-2 self-start rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
          style={{ backgroundColor: copiedAll ? '#15803D' : 'var(--accent-primary)' }}
        >
          {copiedAll ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Đã sao chép cấu hình</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy toàn bộ cấu hình</span>
            </>
          )}
        </button>
      </div>

      {/* Main PC Components Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {pcSpecs.core.map((item, idx) => {
          const Icon = SPEC_ICONS[item.icon] || Cpu;
          return (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel flex items-start gap-3.5 rounded-2xl p-4 transition-colors hover:border-slate-900/20"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] uppercase">
                  {item.category}
                </span>
                <h3 className="mt-0.5 font-display text-base font-bold leading-snug text-slate-900">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-slate-700">{item.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dual Monitor Setup Section */}
      <div className="glass-panel rounded-2xl p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
            <Monitor className="h-4 w-4" />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Hệ Thống 2 Màn Hình (Dual Monitor)
            </h3>
            <p className="text-xs text-slate-600">
              Màn chính 240Hz chơi Valorant và màn phụ 144Hz đọc chat stream
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-900/10 pt-4 sm:grid-cols-2">
          {pcSpecs.monitors.map((mon) => (
            <div key={mon.name} className="rounded-xl bg-slate-900/[0.04] p-4">
              <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] uppercase">
                {mon.role}
              </span>
              <p className="mt-1 font-display text-base font-bold text-slate-900">{mon.name}</p>
              <p className="mt-1 text-sm text-slate-700">{mon.specs}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
