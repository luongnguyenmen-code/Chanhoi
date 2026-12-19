import React, { useEffect, useMemo, useState } from'react';
import { createPortal } from'react-dom';
import { motion, AnimatePresence } from'framer-motion';
import {
  Play,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Calendar,
  Crosshair,
} from'lucide-react';
import { siteConfig } from'../config/siteConfig';

const CATEGORY_LABELS = {
  'Tất cả':'Tất cả',
  Skins:'Skins Yêu Thích',
  Clips:'Clips / Ace',
  Moments:'Khoảnh Khắc',
};

export default function GallerySection() {
  const items = siteConfig.gallery;
  const [selectedCat, setSelectedCat] = useState('Tất cả');
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ['Tất cả',...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCat ==='Tất cả') return items;
    return items.filter((item) => item.category === selectedCat);
  }, [items, selectedCat]);

  const activeItem = activeIndex!== null? filteredItems[activeIndex]: null;

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow ='hidden';

    const onKeyDown = (e) => {
      if (e.key ==='Escape') setActiveIndex(null);
      if (e.key ==='ArrowRight') {
        setActiveIndex((prev) => (prev === null? null: (prev + 1) % filteredItems.length));
      }
      if (e.key ==='ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null? null: (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, filteredItems.length]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const isDirectVideo = (url) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url ||'');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Highlights, Clips &amp; Bộ Sưu Tập Skin
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            Những pha xử lý đáng nhớ và các dòng skin chân ái nhất trong kho đồ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCat(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ?'border'
                    :'border border-slate-900/12 bg-white/75 text-slate-700 hover:border-slate-900/25 hover:text-slate-900'
                }`}
                style={
                  active
                    ? {
                        borderColor:'var(--accent-border)',
                        backgroundColor:'var(--accent-soft)',
                        color:'var(--accent-primary)',
                      }
                    : undefined
                }
              >
                {CATEGORY_LABELS[cat] || cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => {
          const isClip = item.category ==='Clips';
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveIndex(idx)}
              className="glass-panel group relative flex flex-col overflow-hidden rounded-2xl text-left transition-colors duration-200 hover:border-slate-900/25"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/10 transition-opacity duration-200 group-hover:opacity-0" />

                <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-primary)] shadow-sm">
                  {item.tag}
                </span>

                {isClip? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                ): (
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-800 opacity-0 shadow transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                )}

                {item.duration && (
                  <span className="absolute bottom-2.5 right-3 rounded-md bg-slate-900/85 px-2 py-0.5 font-mono text-xs text-white">
                    {item.duration}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-[var(--accent-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-700">
                  {item.description}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-slate-900/10 pt-2.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Crosshair className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    {item.weapon}
                  </span>
                  <span>{item.date}</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {typeof document!=='undefined' &&
        createPortal(
          <AnimatePresence>
            {activeItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setActiveIndex(null)}
                className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-md sm:p-6"
              >
                {filteredItems.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        goPrev();
                      }}
                      aria-label="Mục trước"
                      className="fixed left-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:bg-white md:flex"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        goNext();
                      }}
                      aria-label="Mục tiếp theo"
                      className="fixed right-3 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg transition hover:bg-white md:flex"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeItem.title}
                  className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-900/10 bg-[#FCFBF8] text-slate-900 shadow-2xl"
                >
                  <button
                    onClick={() => setActiveIndex(null)}
                    aria-label="Đóng xem ảnh"
                    className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow transition hover:bg-[#D63A49] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                    {activeItem.videoUrl? (
                      isDirectVideo(activeItem.videoUrl)? (
                        <video
                          src={activeItem.videoUrl}
                          controls
                          autoPlay
                          playsInline
                          className="h-full w-full object-contain"
                        />
                      ): (
                        <iframe
                          src={activeItem.videoUrl}
                          title={activeItem.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      )
                    ): (
                      <img
                        src={activeItem.image}
                        alt={activeItem.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent-primary)]">
                        <Sparkles className="h-3.5 w-3.5" />
                        {activeItem.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/[0.06] px-3 py-1 font-medium text-slate-700">
                        <Crosshair className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                        {activeItem.weapon}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <Calendar className="h-3.5 w-3.5" />
                        {activeItem.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                      {activeItem.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {activeItem.description}
                    </p>

                    {filteredItems.length > 1 && (
                      <div className="mt-5 flex items-center justify-between border-t border-slate-900/10 pt-4 md:hidden">
                        <button
                          onClick={goPrev}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-slate-900/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-800"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                          Trước
                        </button>
                        <span className="font-mono text-xs text-slate-600">
                          {activeIndex + 1} / {filteredItems.length}
                        </span>
                        <button
                          onClick={goNext}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 bg-slate-900/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-800"
                        >
                          Sau
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
