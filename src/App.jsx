import React, { useCallback, useEffect, useRef, useState } from'react';
import { motion, AnimatePresence } from'framer-motion';
import { Sparkles, Heart } from'lucide-react';
import { siteConfig } from'./config/siteConfig';
import { lofiPlayer } from'./utils/lofiEngine';
import AtmosphereBackground from'./components/AtmosphereBackground';
import CustomCursor from'./components/CustomCursor';
import SplashScreen from'./components/SplashScreen';
import HeroProfileCard from'./components/HeroProfileCard';
import NavigationTabs from'./components/NavigationTabs';
import BlogSection from'./components/BlogSection';
import LoadoutSection from'./components/LoadoutSection';
import PcSpecsSection from'./components/PcSpecsSection';
import GallerySection from'./components/GallerySection';
import MusicPlayer from'./components/MusicPlayer';
import ToastNotification from'./components/ToastNotification';

const AGENT_THEMES = [
  { id:'chanhoi', name:'ChanhOi', swatch:'#166534' },
  { id:'coral', name:'Coral', swatch:'#D63A49' },
  { id:'sage', name:'Sage', swatch:'#0F766E' },
  { id:'amber', name:'Gold', swatch:'#B45309' },
];

export default function App() {
  const [entered, setEntered] = useState(false);
  const [activeTab, setActiveTab] = useState('blog');
  const [agentTheme, setAgentTheme] = useState(siteConfig.meta.defaultAgentTheme ||'chanhoi');

  const playlist = siteConfig.playlist;
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [muted, setMuted] = useState(false);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const currentTrack = playlist[trackIndex] || playlist[0];

  useEffect(() => {
    document.documentElement.setAttribute('data-agent-theme', agentTheme);
    document.title = siteConfig.meta.siteTitle;
  }, [agentTheme]);

  useEffect(() => {
    return () => {
      lofiPlayer.pause();
    };
  }, []);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const handleCopy = useCallback(
    async (text, message) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position ='fixed';
          textarea.style.opacity ='0';
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        showToast(message ||`Đã sao chép: ${text}`);
      } catch {
        showToast(`Mã của bạn: ${text}`);
      }
    },
    [showToast]
  );

  const handleEnterSite = useCallback(() => {
    setEntered(true);
    if (currentTrack) {
      lofiPlayer.setVolume(volume);
      lofiPlayer.playTrack(currentTrack);
      setIsPlaying(true);
    }
  }, [currentTrack, volume]);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      lofiPlayer.pause();
      setIsPlaying(false);
    } else {
      if (!lofiPlayer.currentTrack) {
        lofiPlayer.playTrack(currentTrack);
      } else {
        lofiPlayer.resume();
      }
      setIsPlaying(true);
    }
  }, [isPlaying, currentTrack]);

  const handleSelectTrack = useCallback(
    (nextIndex) => {
      const safeIndex = (nextIndex + playlist.length) % playlist.length;
      setTrackIndex(safeIndex);
      const nextTrack = playlist[safeIndex];
      lofiPlayer.playTrack(nextTrack);
      setIsPlaying(true);
    },
    [playlist]
  );

  const handleVolumeChange = useCallback(
    (val) => {
      setVolume(val);
      if (val > 0 && muted) {
        setMuted(false);
        lofiPlayer.setMuted(false);
      }
      lofiPlayer.setVolume(val);
    },
    [muted]
  );

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next =!prev;
      lofiPlayer.setMuted(next);
      return next;
    });
  }, []);

  return (
    <div className="relative min-h-screen text-slate-900">
      <AtmosphereBackground agentTheme={agentTheme} />
      <CustomCursor />
      <ToastNotification toast={toast} />
      <SplashScreen visible={!entered} onEnter={handleEnterSite} />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pb-28 pt-5 sm:px-6 sm:pt-7">
        {/* Clean Light Floating Top Bar */}
        <header className="mb-6 flex items-center justify-between gap-3">
          <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span className="font-display text-xs font-bold tracking-wide text-slate-900 uppercase">
              {siteConfig.profile.displayName} // VAL
            </span>
          </div>

          <div
            className="glass-pill inline-flex items-center gap-1 rounded-full p-1"
            aria-label="Đổi tông màu theo Agent"
          >
            {AGENT_THEMES.map((theme) => {
              const active = agentTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => setAgentTheme(theme.id)}
                  title={`Tông màu ${theme.name}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    active
                      ?'bg-slate-900 text-white'
                      :'text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-900'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: theme.swatch }}
                  />
                  <span className="hidden sm:inline">{theme.name}</span>
                </button>
              );
            })}
          </div>
        </header>

        <HeroProfileCard
          onCopy={handleCopy}
          onNotify={showToast}
          currentTrack={currentTrack}
          isMusicPlaying={isPlaying}
        />

        <NavigationTabs activeTab={activeTab} onChange={setActiveTab} />

        <main className="mt-7 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab ==='blog' && <BlogSection onCopy={handleCopy} />}
              {activeTab ==='loadout' && <LoadoutSection onCopy={handleCopy} />}
              {activeTab ==='pc' && <PcSpecsSection onCopy={handleCopy} />}
              {activeTab ==='gallery' && <GallerySection />}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="mt-14 border-t border-slate-900/10 pt-6 text-center text-sm text-slate-700">
          <p className="inline-flex items-center justify-center gap-1.5">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 fill-[var(--accent-primary)] text-[var(--accent-primary)]" />
            <span>
              by {siteConfig.profile.displayName} ({siteConfig.profile.fullName}) • Valorant
              Streamer
            </span>
          </p>
        </footer>
      </div>

      {entered && (
        <MusicPlayer
          track={currentTrack}
          isPlaying={isPlaying}
          volume={volume}
          muted={muted}
          onTogglePlay={handleTogglePlay}
          onNext={() => handleSelectTrack(trackIndex + 1)}
          onPrev={() => handleSelectTrack(trackIndex - 1)}
          onVolumeChange={handleVolumeChange}
          onToggleMute={handleToggleMute}
        />
      )}
    </div>
  );
}
