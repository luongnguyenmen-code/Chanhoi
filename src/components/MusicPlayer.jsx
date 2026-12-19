import React, { useEffect, useState } from'react';
import { motion, AnimatePresence } from'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ChevronDown,
  Disc3,
} from'lucide-react';

export default function MusicPlayer({
  track,
  isPlaying,
  volume,
  muted,
  onTogglePlay,
  onNext,
  onPrev,
  onVolumeChange,
  onToggleMute,
}) {
  const [minimized, setMinimized] = useState(() =>
    typeof window!=='undefined'? window.innerWidth < 640: false
  );

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 640) setMinimized(true);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!track) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]"
    >
      <AnimatePresence mode="wait">
        {minimized? (
          <motion.button
            key="mini-disc"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setMinimized(false)}
            aria-label="Mở trình phát nhạc"
            className="glass-panel relative flex h-14 w-14 items-center justify-center rounded-full p-1.5 transition-transform hover:scale-105"
          >
            <img
              src={track.cover}
              alt={track.title}
              className={`h-full w-full rounded-full object-cover ${
                isPlaying?'animate-spin-slow':''
              }`}
            />
            <span className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-900/35">
              <Disc3 className="h-4 w-4 text-white" />
            </span>
            {isPlaying && (
              <span
                className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full ring-2 ring-white"
                style={{ backgroundColor:'var(--accent-primary)' }}
              />
            )}
          </motion.button>
        ): (
          <motion.div
            key="full-player"
            initial={{ scale: 0.96, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel w-[294px] rounded-2xl p-3.5 sm:w-[316px]"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0">
                <div
                  className={`h-full w-full overflow-hidden rounded-full border-2 p-[2px] ${
                    isPlaying?'animate-spin-slow':''
                  }`}
                  style={{ borderColor:'var(--accent-border)' }}
                >
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 m-auto h-2.5 w-2.5 rounded-full border border-slate-300 bg-white" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate font-display text-sm font-bold text-slate-900">
                    {track.title}
                  </p>
                  {isPlaying && (
                    <div className="flex h-3 shrink-0 items-end gap-[2px]" aria-hidden="true">
                      <span
                        className="eq-bar h-full w-[2.5px] rounded-full"
                        style={{ backgroundColor:'var(--accent-primary)', animationDelay:'0ms' }}
                      />
                      <span
                        className="eq-bar h-full w-[2.5px] rounded-full"
                        style={{ backgroundColor:'var(--accent-secondary)', animationDelay:'180ms' }}
                      />
                      <span
                        className="eq-bar h-full w-[2.5px] rounded-full"
                        style={{ backgroundColor:'var(--accent-primary)', animationDelay:'340ms' }}
                      />
                    </div>
                  )}
                </div>
                <p className="truncate text-xs text-slate-600">{track.artist}</p>
              </div>

              <button
                onClick={() => setMinimized(true)}
                aria-label="Thu gọn trình phát nhạc"
                className="rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-900/[0.06] hover:text-slate-900"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-900/10 pt-2.5">
              <div className="flex items-center gap-1">
                <button
                  onClick={onPrev}
                  aria-label="Bài trước"
                  className="rounded-lg p-1.5 text-slate-700 transition hover:bg-slate-900/[0.06] hover:text-slate-900"
                >
                  <SkipBack className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={onTogglePlay}
                  aria-label={isPlaying?'Tạm dừng nhạc':'Phát nhạc'}
                  className="flex h-8 w-8 items-center justify-center rounded-full transition hover:brightness-110 active:scale-95"
                  style={{
                    backgroundColor:'var(--accent-primary)',
                    color:'var(--accent-ink)',
                  }}
                >
                  {isPlaying? (
                    <Pause className="h-3.5 w-3.5 fill-current" />
                  ): (
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  )}
                </button>
                <button
                  onClick={onNext}
                  aria-label="Bài tiếp theo"
                  className="rounded-lg p-1.5 text-slate-700 transition hover:bg-slate-900/[0.06] hover:text-slate-900"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onToggleMute}
                  aria-label={muted?'Bật âm thanh':'Tắt tiếng'}
                  className="rounded-lg p-1 text-slate-700 transition hover:text-slate-900"
                >
                  {muted || volume === 0? (
                    <VolumeX className="h-3.5 w-3.5 text-slate-500" />
                  ): (
                    <Volume2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={muted? 0: volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  aria-label="Âm lượng nhạc nền"
                  className="val-slider w-20"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
