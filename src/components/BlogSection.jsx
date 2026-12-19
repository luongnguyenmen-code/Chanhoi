import React, { useEffect, useMemo, useState } from'react';
import { createPortal } from'react-dom';
import { motion, AnimatePresence } from'framer-motion';
import {
  Calendar,
  Clock,
  ArrowUpRight,
  X,
  Heart,
  Share2,
  Sparkles,
  Quote,
  CheckCircle2,
} from'lucide-react';
import { siteConfig } from'../config/siteConfig';

const TAG_COLORS = {
  '#LeoRank': { bg:'bg-[#FEE2E2]', text:'text-[#B91C2C]', border:'border-[#FECACA]' },
  '#Tips': { bg:'bg-[#FEF3C7]', text:'text-[#92400E]', border:'border-[#FDE68A]' },
  '#Daily': { bg:'bg-[#DCFCE7]', text:'text-[#166534]', border:'border-[#BBF7D0]' },
};

export default function BlogSection({ onCopy }) {
  const posts = siteConfig.blogPosts;
  const [selectedTag, setSelectedTag] = useState('Tất cả');
  const [activePost, setActivePost] = useState(null);
  const [likedIds, setLikedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('chanhoi_blog_likes');
      return saved? JSON.parse(saved): [];
    } catch {
      return [];
    }
  });

  const tags = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.tag)));
    return ['Tất cả',...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedTag ==='Tất cả') return posts;
    return posts.filter((p) => p.tag === selectedTag);
  }, [posts, selectedTag]);

  useEffect(() => {
    if (!activePost) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow ='hidden';

    const onKeyDown = (e) => {
      if (e.key ==='Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePost]);

  const toggleLike = (id) => {
    setLikedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists? prev.filter((item) => item!== id): [...prev, id];
      try {
        localStorage.setItem('chanhoi_blog_likes', JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Nhật ký Leo Rank &amp; Góc Tâm Sự
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            Những ghi chép nhỏ về Valorant, mẹo chơi agent và vài chuyện chill mỗi tối.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ?'border text-slate-900'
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
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredPosts.map((post, idx) => {
          const style = TAG_COLORS[post.tag] || TAG_COLORS['#Daily'];
          const isLiked = likedIds.includes(post.id);

          return (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActivePost(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key ==='Enter' || e.key ===' ') {
                  e.preventDefault();
                  setActivePost(post);
                }
              }}
              className="glass-panel group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-colors duration-200 hover:border-slate-900/25"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={post.cover}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/10 transition-opacity duration-200 group-hover:opacity-0" />

                <span
                  className={`absolute left-3.5 top-3.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm ${style.bg} ${style.text} ${style.border}`}
                >
                  {post.tag}
                </span>

                {isLiked && (
                  <span className="absolute right-3.5 top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#D63A49] shadow">
                    <Heart className="h-3.5 w-3.5 fill-current" />
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    {post.date}
                  </span>
                  <span aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-[var(--accent-primary)]">
                  {post.title}
                </h3>

                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-700">
                  {post.excerpt}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-900/10 pt-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]">
                    Đọc chi tiết
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="font-mono text-xs text-slate-600 uppercase">
                    Bài 0{idx + 1}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {typeof document!=='undefined' &&
        createPortal(
          <AnimatePresence>
            {activePost && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setActivePost(null)}
                className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/55 p-3 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={activePost.title}
                  className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-900/10 bg-[#FCFBF8] text-slate-900 shadow-2xl"
                >
                  <button
                    onClick={() => setActivePost(null)}
                    aria-label="Đóng bài viết"
                    className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/15 bg-white/90 text-slate-800 shadow transition hover:bg-[#D63A49] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="overflow-y-auto">
                    <div className="relative aspect-[16/8.5] w-full overflow-hidden">
                      <img
                        src={activePost.cover}
                        alt={activePost.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute bottom-4 left-5 right-5 sm:left-8 sm:right-8">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-[var(--accent-primary)] shadow">
                          <Sparkles className="h-3.5 w-3.5" />
                          {activePost.tag}
                        </span>
                      </div>
                    </div>

                    <div className="px-5 pb-7 pt-5 sm:px-8">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                          {activePost.date}
                        </span>
                        <span aria-hidden="true">•</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-500" />
                          {activePost.readTime}
                        </span>
                        <span aria-hidden="true">•</span>
                        <span className="font-medium text-slate-700">
                          Viết bởi {siteConfig.profile.displayName}
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
                        {activePost.title}
                      </h2>

                      <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700 sm:text-[15px]">
                        {activePost.content.map((block, index) => {
                          if (block.type ==='heading') {
                            return (
                              <h3
                                key={index}
                                className="pt-2 font-display text-lg font-bold text-slate-900 sm:text-xl"
                              >
                                {block.text}
                              </h3>
                            );
                          }

                          if (block.type ==='quote') {
                            return (
                              <blockquote
                                key={index}
                                className="my-4 border-l-2 py-2 pl-4 italic text-slate-800"
                                style={{ borderColor:'var(--accent-primary)' }}
                              >
                                <Quote className="mb-1.5 h-4 w-4 text-[var(--accent-primary)]" />
                                “{block.text}”
                              </blockquote>
                            );
                          }

                          if (block.type ==='tips') {
                            return (
                              <div
                                key={index}
                                className="my-5 border-b border-t border-slate-900/10 py-4"
                              >
                                <p className="font-display text-sm font-bold text-[var(--accent-primary)]">
                                  {block.title}
                                </p>
                                <ul className="mt-3 space-y-2.5">
                                  {block.items.map((tip, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                                    >
                                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                                      <span>{tip}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          }

                          if (block.type ==='image') {
                            return (
                              <figure key={index} className="my-4 overflow-hidden rounded-2xl">
                                <img
                                  src={block.src}
                                  alt={block.caption ||''}
                                  className="w-full object-cover"
                                />
                                {block.caption && (
                                  <figcaption className="bg-slate-100 px-4 py-2 text-center text-xs text-slate-600">
                                    {block.caption}
                                  </figcaption>
                                )}
                              </figure>
                            );
                          }

                          return <p key={index}>{block.text}</p>;
                        })}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-5">
                        <button
                          onClick={() => toggleLike(activePost.id)}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                            likedIds.includes(activePost.id)
                              ?'border-[#D63A49]/40 bg-[#FEE2E2] text-[#B91C2C]'
                              :'border-slate-900/15 bg-slate-900/[0.04] text-slate-800 hover:bg-slate-900/[0.08]'
                          }`}
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              likedIds.includes(activePost.id)?'fill-current':''
                            }`}
                          />
                          {likedIds.includes(activePost.id)
                            ?'Đã thả tim bài viết!'
                            :'Thả tim bài viết'}
                        </button>

                        <button
                          onClick={() =>
                            onCopy(
                              `${window.location.origin}/#blog-${activePost.id}`,
                              'Đã sao chép đường dẫn bài viết!'
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 bg-slate-900/[0.04] px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-900/[0.08]"
                        >
                          <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                          Chia sẻ bài viết
                        </button>
                      </div>
                    </div>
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
