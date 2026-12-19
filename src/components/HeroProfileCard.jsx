import React, { useEffect, useState } from'react';
import { motion, AnimatePresence } from'framer-motion';
import {
  Crown,
  Crosshair,
  Globe,
  Sparkles,
  Coffee,
  MapPin,
  Eye,
  Copy,
  Check,
  ExternalLink,
  Gamepad2,
  Music2,
  Heart,
  Radio,
  Phone,
  Mail,
  UserPlus,
  Link2,
  ChevronDown,
} from'lucide-react';
import TiltCard from'./TiltCard';
import { siteConfig } from'../config/siteConfig';

const BADGE_ICONS = {
  crown: Crown,
  crosshair: Crosshair,
  globe: Globe,
  sparkles: Sparkles,
  coffee: Coffee,
  radio: Radio,
  heart: Heart,
};

const STATUS_STYLES = {
  online: { dot:'bg-emerald-600', text:'text-emerald-800' },
  ingame: { dot:'bg-[#1F7A4C]', text:'text-[#1F7A4C]' },
  idle: { dot:'bg-amber-600', text:'text-amber-800' },
  dnd: { dot:'bg-rose-600', text:'text-rose-800' },
};

function SocialBrandIcon({ id }) {
  switch (id) {
    case'discord':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0.031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0.372-.292.074.074 0 0 1.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1.078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0.084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    case'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case'phone':
      return <Phone className="h-4 w-4" />;
    case'email':
      return <Mail className="h-4 w-4" />;
    case'vcard':
      return <UserPlus className="h-4 w-4" />;
    case'linkbio':
      return <Link2 className="h-4 w-4" />;
    default:
      return <ExternalLink className="h-4 w-4" />;
  }
}

function formatElapsed(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2,'0');
  return hrs > 0?`${pad(hrs)}:${pad(mins)}:${pad(secs)}`:`${pad(mins)}:${pad(secs)}`;
}

function downloadVCard(vcard) {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${vcard.fullName}`,
    `NICKNAME:${vcard.nickname}`,
    `TITLE:${vcard.title}`,
    `TEL;TYPE=CELL:${vcard.phone}`,
    `EMAIL;TYPE=WORK:${vcard.email}`,
    `URL:${vcard.website}`,
    `NOTE:${vcard.note}`,
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([lines], { type:'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download ='Bui_Tran_Khanh_Linh_ChanhOi.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function HeroProfileCard({ onCopy, onNotify, currentTrack, isMusicPlaying }) {
  const { profile, badges, featuredLink, socials, activity } = siteConfig;
  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [hoveredBadge, setHoveredBadge] = useState(null);
  const [showGreeting, setShowGreeting] = useState(true);
  const [elapsedSec, setElapsedSec] = useState((activity.startMinutesAgo || 24) * 60 + 12);

  useEffect(() => {
    const lines = profile.typewriterLines;
    const chars = Array.from(lines[lineIdx] ||'');
    const typedChars = Array.from(typed);
    let timer;

    if (!isDeleting && typedChars.length < chars.length) {
      timer = setTimeout(() => setTyped(chars.slice(0, typedChars.length + 1).join('')), 46);
    } else if (!isDeleting && typedChars.length === chars.length) {
      timer = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && typedChars.length > 0) {
      timer = setTimeout(() => setTyped(chars.slice(0, typedChars.length - 1).join('')), 22);
    } else {
      setIsDeleting(false);
      setLineIdx((prev) => (prev + 1) % lines.length);
    }

    return () => clearTimeout(timer);
  }, [typed, isDeleting, lineIdx, profile.typewriterLines]);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyAction = (id, text, message) => {
    onCopy(text, message);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id? null: prev));
    }, 1800);
  };

  const handleSaveVCard = (social) => {
    if (profile.vcard) {
      downloadVCard(profile.vcard);
    }
    setCopiedId(social.id);
    if (onNotify) {
      onNotify(social.toastMessage ||'Đã lưu danh bạ ChanhOi');
    }
    setTimeout(() => {
      setCopiedId((prev) => (prev === social.id? null: prev));
    }, 1800);
  };

  const statusMeta = STATUS_STYLES[profile.status] || STATUS_STYLES.online;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto w-full max-w-2xl"
    >
      <TiltCard maxTilt={3.5} className="rounded-3xl">
        {/* No overflow-hidden so badge tooltips float freely without clipping */}
        <div className="glass-panel relative rounded-3xl p-5 sm:p-8">
          {/* Top Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/[0.05] px-3 py-1">
              <span className={`h-2 w-2 rounded-full ${statusMeta.dot}`} />
              <span className={`font-semibold ${statusMeta.text}`}>{profile.statusLabel}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {profile.location}
              </span>
              <span className="hidden items-center gap-1.5 text-slate-700 sm:inline-flex">
                <Heart className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                {profile.pronouns}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <Eye className="h-3.5 w-3.5 text-slate-500" />
                {profile.views}
              </span>
            </div>
          </div>

          {/* Center Profile Avatar & Identity */}
          <div className="mt-6 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <img
                src={profile.avatar}
                alt={profile.fullName || profile.displayName}
                className="h-24 w-24 rounded-full border-2 object-cover object-top shadow-md sm:h-28 sm:w-28"
                style={{ borderColor:'var(--accent-primary)' }}
              />
              <span
                title={profile.statusLabel}
                className={`absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-white ${statusMeta.dot}`}
              />
            </div>

            <div className="flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {profile.displayName}
                </h1>
                <span
                  className="rounded-lg px-2.5 py-1 font-mono text-xs font-semibold"
                  style={{
                    backgroundColor:'var(--accent-soft)',
                    color:'var(--accent-primary)',
                  }}
                >
                   {profile.birthYear}
                </span>
              </div>

              {profile.fullName && (
                <p className="mt-1.5 text-sm font-medium text-slate-800">
                  {profile.fullName} <span className="text-slate-400">•</span>{''}
                  <span className="text-slate-600">{profile.occupation}</span>
                </p>
              )}
            </div>

            {/* Typewriter Tagline */}
            <div className="mt-2.5 flex min-h-[1.75rem] items-center justify-center px-2 text-sm font-semibold text-[var(--accent-primary)] sm:text-[15px]">
              <span>{typed}</span>
              <span
                className="ml-0.5 inline-block h-4 w-[2px]"
                style={{ backgroundColor:'var(--accent-primary)' }}
              />
            </div>

            {/* Bio Quote */}
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-700">
              {profile.bioQuote}
            </p>

            {/* Editorial Greeting Note */}
            {profile.greetingNote && profile.greetingNote.length > 0 && (
              <div
                className="mt-4 w-full max-w-lg border-l-2 pl-4 text-left"
                style={{ borderColor:'var(--accent-primary)' }}
              >
                <button
                  type="button"
                  onClick={() => setShowGreeting((v) =>!v)}
                  className="flex w-full items-center justify-between py-1 text-xs font-semibold text-slate-800 transition hover:text-slate-950"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    Lời nhắn từ {profile.displayName} 
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-600 transition-transform duration-200 ${
                      showGreeting?'rotate-180':''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showGreeting && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height:'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-1 pt-1.5 text-sm leading-relaxed text-slate-700">
                        {profile.greetingNote.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Badges with Unclipped High-Contrast Tooltips */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {badges.map((badge) => {
                const IconComp = BADGE_ICONS[badge.icon] || Sparkles;
                const isHovered = hoveredBadge === badge.id;
                return (
                  <div
                    key={badge.id}
                    onMouseEnter={() => setHoveredBadge(badge.id)}
                    onMouseLeave={() => setHoveredBadge(null)}
                    onFocus={() => setHoveredBadge(badge.id)}
                    onBlur={() => setHoveredBadge(null)}
                    tabIndex={0}
                    className="relative outline-none"
                  >
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/[0.055] px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-900/[0.1]">
                      <IconComp className="h-3.5 w-3.5" style={{ color: badge.color }} />
                      <span>{badge.label}</span>
                    </div>

                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 w-max max-w-[240px] -translate-x-1/2 rounded-xl bg-slate-900 px-3 py-2 text-center text-xs leading-snug text-white shadow-xl"
                      >
                        {badge.tooltip}
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Featured CTA Link: Cộng Đồng ValoRant Discord */}
          {featuredLink && (
            <div className="mt-6 border-t border-slate-900/10 pt-5">
              <a
                href={featuredLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-colors duration-200 hover:bg-slate-900/[0.04]"
                style={{
                  borderColor:'var(--accent-border)',
                  backgroundColor:'var(--accent-soft)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5]/15 text-[#4338CA]">
                    <SocialBrandIcon id="discord" />
                  </span>
                  <div className="min-w-0 text-left">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-slate-900 sm:text-base">
                        {featuredLink.label}
                      </span>
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold text-white"
                        style={{ backgroundColor:'var(--accent-primary)' }}
                      >
                        {featuredLink.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm text-slate-700">
                      {featuredLink.subtitle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            </div>
          )}

          {/* Social & Contact Links Grid */}
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {socials.map((social) => {
              const isCopy = social.type ==='copy';
              const isVCard = social.type ==='vcard';
              const isCopied = copiedId === social.id;

              const content = (
                <>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor:`${social.accent}18`,
                        color: social.accent,
                      }}
                    >
                      <SocialBrandIcon id={social.id} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold text-slate-900">
                        {social.name}
                      </p>
                      <p className="truncate font-mono text-xs text-slate-600">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-slate-500 transition group-hover:text-slate-900">
                    {isCopy || isVCard? (
                      isCopied? (
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                      ): isVCard? (
                        <UserPlus className="h-3.5 w-3.5" />
                      ): (
                        <Copy className="h-3.5 w-3.5" />
                      )
                    ): (
                      <ExternalLink className="h-3.5 w-3.5" />
                    )}
                  </span>
                </>
              );

              const cls =
                'group flex items-center justify-between gap-1.5 rounded-xl bg-slate-900/[0.045] px-2.5 py-2.5 text-left transition-colors duration-150 hover:bg-slate-900/[0.09] sm:px-3';

              if (isCopy) {
                return (
                  <button
                    key={social.id}
                    onClick={() =>
                      handleCopyAction(
                        social.id,
                        social.copyValue,
                        social.toastMessage ||`Đã copy ${social.name}: ${social.copyValue}`
                      )
                    }
                    className={cls}
                  >
                    {content}
                  </button>
                );
              }

              if (isVCard) {
                return (
                  <button
                    key={social.id}
                    onClick={() => handleSaveVCard(social)}
                    className={cls}
                  >
                    {content}
                  </button>
                );
              }

              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {content}
                </a>
              );
            })}
          </div>

          {/* Flattened Activity Footer Row */}
          <div className="mt-5 flex flex-col gap-3 border-t border-slate-900/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-12 shrink-0">
                <img
                  src={activity.coverImage}
                  alt={activity.appName}
                  className="h-full w-full rounded-xl object-cover"
                />
                <span
                  className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-white"
                  style={{ backgroundColor:'var(--accent-primary)' }}
                >
                  <Gamepad2 className="h-2.5 w-2.5" />
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-xs font-bold text-slate-900 uppercase">
                    Playing {activity.appName}
                  </span>
                  <span
                    className="rounded px-2 py-0.5 font-mono text-xs font-semibold"
                    style={{
                      backgroundColor:'var(--accent-soft)',
                      color:'var(--accent-primary)',
                    }}
                  >
                    {activity.badgeText}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-sm font-medium text-slate-800">
                  {activity.details}
                </p>
                <p className="truncate text-xs text-slate-600">
                  {activity.state} •{''}
                  <span className="font-mono text-slate-700">{formatElapsed(elapsedSec)}</span>
                </p>
              </div>
            </div>

            {currentTrack && (
              <div className="flex items-center gap-2.5 self-start text-left sm:self-center">
                <Music2
                  className={`h-4 w-4 shrink-0 ${
                    isMusicPlaying?'text-[var(--accent-primary)]':'text-slate-500'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-600">
                    {isMusicPlaying?'Đang phát':'Tạm dừng'}
                  </p>
                  <p className="max-w-[155px] truncate text-sm font-semibold text-slate-900">
                    {currentTrack.title}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </TiltCard>
    </motion.section>
  );
}
