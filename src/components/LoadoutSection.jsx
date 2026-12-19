import React, { useState } from'react';
import { motion } from'framer-motion';
import {
  Copy,
  Check,
  Sliders,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Square,
  Sparkles,
  Trophy,
  Flame,
} from'lucide-react';
import { siteConfig } from'../config/siteConfig';

const PREVIEW_SCENES = [
  { id:'dark', label:'Tối', bg:'#1B2532' },
  { id:'ascent', label:'Ascent', bg:'#5D6670' },
  { id:'sunset', label:'Sunset', bg:'#735162' },
  { id:'icebox', label:'Icebox', bg:'#B9CBD8' },
];

const GEAR_ICONS = {
  Mouse: Mouse,
  Keyboard: Keyboard,
  Mousepad: Square,
  Headset: Headphones,
  Monitor: Monitor,
};

function CrosshairGraphic({ preview }) {
  const cx = 40;
  const cy = 40;
  const color = preview.color ||'#9BE564';

  if (preview.type ==='dot') {
    const r = (preview.dotSize || 5) / 2;
    return (
      <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
        {preview.outline && (
          <circle cx={cx} cy={cy} r={r + 1.3} fill="rgba(0,0,0,0.85)" />
        )}
        <circle cx={cx} cy={cy} r={r} fill={color} />
      </svg>
    );
  }

  if (preview.type ==='flower') {
    const g = preview.gap || 3;
    const len = preview.length || 4;
    const thick = preview.thickness || 4;
    return (
      <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
        <g fill="rgba(0,0,0,0.65)">
          <rect x={cx - thick / 2 - 1} y={cy - g - len - 1} width={thick + 2} height={len + 2} rx="2" />
          <rect x={cx - thick / 2 - 1} y={cy + g - 1} width={thick + 2} height={len + 2} rx="2" />
          <rect x={cx - g - len - 1} y={cy - thick / 2 - 1} width={len + 2} height={thick + 2} rx="2" />
          <rect x={cx + g - 1} y={cy - thick / 2 - 1} width={len + 2} height={thick + 2} rx="2" />
        </g>
        <g fill={color}>
          <rect x={cx - thick / 2} y={cy - g - len} width={thick} height={len} rx="1.5" />
          <rect x={cx - thick / 2} y={cy + g} width={thick} height={len} rx="1.5" />
          <rect x={cx - g - len} y={cy - thick / 2} width={len} height={thick} rx="1.5" />
          <rect x={cx + g} y={cy - thick / 2} width={len} height={thick} rx="1.5" />
          {preview.centerDot && <circle cx={cx} cy={cy} r="1.4" fill="#ffffff" />}
        </g>
      </svg>
    );
  }

  const len = preview.length || 8;
  const thick = preview.thickness || 2;
  const gap = preview.gap || 4;

  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
      {preview.outline && (
        <g fill="rgba(0,0,0,0.85)">
          <rect x={cx - thick / 2 - 1} y={cy - gap - len - 1} width={thick + 2} height={len + 2} />
          <rect x={cx - thick / 2 - 1} y={cy + gap - 1} width={thick + 2} height={len + 2} />
          <rect x={cx - gap - len - 1} y={cy - thick / 2 - 1} width={len + 2} height={thick + 2} />
          <rect x={cx + gap - 1} y={cy - thick / 2 - 1} width={len + 2} height={thick + 2} />
        </g>
      )}
      <g fill={color}>
        <rect x={cx - thick / 2} y={cy - gap - len} width={thick} height={len} />
        <rect x={cx - thick / 2} y={cy + gap} width={thick} height={len} />
        <rect x={cx - gap - len} y={cy - thick / 2} width={len} height={thick} />
        <rect x={cx + gap} y={cy - thick / 2} width={len} height={thick} />
        {preview.centerDot && <circle cx={cx} cy={cy} r="1.3" />}
      </g>
    </svg>
  );
}

export default function LoadoutSection({ onCopy }) {
  const { crosshairs, settings, gear, topAgents } = siteConfig.loadout;
  const [sceneId, setSceneId] = useState('dark');
  const [copiedId, setCopiedId] = useState(null);

  const activeScene = PREVIEW_SCENES.find((s) => s.id === sceneId) || PREVIEW_SCENES[0];

  const handleCopyCrosshair = (item) => {
    onCopy(item.code,`Đã copy mã tâm ngắm "${item.name}"!`);
    setCopiedId(item.id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === item.id? null: prev));
    }, 1800);
  };

  return (
    <div className="space-y-8">
      {/* 1. Crosshair Codes Showcase */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Bộ Sưu Tập Crosshair
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Bấm 1-Click Copy rồi dán thẳng vào mục Import Profile Code trong Valorant nhé.
            </p>
          </div>

          <div className="glass-pill inline-flex items-center gap-1 self-start rounded-full p-1 text-xs">
            <span className="px-2.5 text-slate-600">Nền thử tâm:</span>
            {PREVIEW_SCENES.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setSceneId(scene.id)}
                className={`rounded-full px-2.5 py-1 font-semibold transition-colors ${
                  sceneId === scene.id
                    ?'bg-slate-900 text-white'
                    :'text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-900'
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {crosshairs.map((item, idx) => {
            const isCopied = copiedId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-4 transition-colors hover:border-slate-900/20"
              >
                <div>
                  <div
                    className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-xl"
                    style={{ backgroundColor: activeScene.bg }}
                  >
                    <CrosshairGraphic preview={item.preview} />
                    <span className="absolute left-2.5 top-2 rounded-md bg-slate-900/80 px-2.5 py-0.5 text-xs font-medium text-white">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{item.description}</p>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="truncate rounded-xl bg-slate-900/[0.05] px-3 py-2 font-mono text-xs text-slate-700">
                    {item.code}
                  </div>
                  <button
                    onClick={() => handleCopyCrosshair(item)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl py-2.5 font-display text-xs font-bold uppercase transition hover:brightness-110 active:scale-[0.98]"
                    style={{
                      backgroundColor: isCopied?'#15803D':'var(--accent-primary)',
                      color:'#FFFFFF',
                    }}
                  >
                    {isCopied? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Đã Sao Chép Mã!</span>
                      </>
                    ): (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Crosshair Code</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 2. Sensitivity & Gear Setup */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="glass-panel rounded-2xl p-5 lg:col-span-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Sliders className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Settings &amp; Sensitivity
              </h3>
              <p className="text-xs text-slate-600">Thông số chuột &amp; hiển thị hiện tại</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-900/10 pt-4">
            {settings.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-slate-900/[0.04] p-3">
                <p className="text-xs font-medium text-slate-600">{stat.label}</p>
                <p className="mt-1 font-display text-lg font-bold text-slate-900">{stat.value}</p>
                <p className="mt-0.5 text-xs font-medium text-[var(--accent-primary)]">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">Góc Gaming Gear</h3>
              <p className="text-xs text-slate-600">Đồ nghề đồng hành trong mọi buổi stream</p>
            </div>
          </div>

          <div className="mt-4 divide-y divide-slate-900/10 border-t border-slate-900/10">
            {gear.map((item) => {
              const Icon = GEAR_ICONS[item.category] || Monitor;
              return (
                <div key={item.category} className="flex items-center gap-3.5 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900/[0.05] text-[var(--accent-primary)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-slate-600 uppercase">
                        {item.category}
                      </span>
                      <span className="truncate font-display text-sm font-bold text-slate-900">
                        {item.name}
                      </span>
                    </div>
                    <p className="truncate text-sm text-slate-700">{item.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Top 3 Favorite Agents */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Top 3 Agent Tủ
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              Thống kê mùa hiện tại và vài dòng ghi chú cực chân thực.
            </p>
          </div>
          <span className="glass-pill hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-slate-700 sm:inline-flex">
            <Trophy className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            Episode 9 • Act 3
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {topAgents.map((agent, idx) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel relative rounded-2xl p-5 transition-colors hover:border-slate-900/20"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span
                    className="inline-block rounded-md px-2.5 py-0.5 font-mono text-xs font-semibold uppercase"
                    style={{
                      backgroundColor:`${agent.accent}18`,
                      color: agent.accent,
                    }}
                  >
                    {agent.role}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                    {agent.name}
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/[0.06] font-display text-sm font-bold text-slate-800">
                  #0{idx + 1}
                </span>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">Tỷ lệ thắng (Win Rate)</span>
                  <span className="font-mono font-bold" style={{ color: agent.accent }}>
                    {agent.winRate}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-900/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: agent.winRate / 100 }}
                    transition={{ duration: 0.7, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full rounded-full"
                    style={{
                      transformOrigin:'left center',
                      backgroundColor: agent.accent,
                    }}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-900/10 pt-3.5 text-center">
                <div>
                  <p className="text-xs text-slate-600 uppercase">K/D Ratio</p>
                  <p className="mt-0.5 font-display text-base font-bold text-slate-900">
                    {agent.kd}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 uppercase">Matches</p>
                  <p className="mt-0.5 font-display text-base font-bold text-slate-900">
                    {agent.matches}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">{agent.note}</p>

              <div className="mt-3.5 flex items-center gap-1.5 border-t border-slate-900/10 pt-3 text-xs text-slate-600">
                <Flame className="h-3.5 w-3.5" style={{ color: agent.accent }} />
                <span>Signature: {agent.signature}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
