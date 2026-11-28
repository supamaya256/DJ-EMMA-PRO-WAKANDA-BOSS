import React, { useEffect, useState } from 'react';
import { Menu, X, ShieldCheck, Music } from 'lucide-react';
import { ActiveTab } from '../types';
import { useAudio } from '../context/AudioContext';

interface MosslineNavProps {
  activeTab: ActiveTab;
  isAdmin: boolean;
  isSubPage: boolean;
  onJumpToSection: (sectionId: string) => void;
  onTabChange: (tab: ActiveTab) => void;
  onOpenAdmin: () => void;
}

export const MosslineNav: React.FC<MosslineNavProps> = ({
  isAdmin,
  isSubPage,
  onJumpToSection,
  onTabChange,
  onOpenAdmin,
}) => {
  const { currentTrack, isPlaying, togglePlay } = useAudio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled((window.scrollY || 0) > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goSection = (id: string) => {
    setMobileMenuOpen(false);
    if (isSubPage) {
      onTabChange('home');
      window.setTimeout(() => onJumpToSection(id), 80);
    } else {
      onJumpToSection(id);
    }
  };

  const navLinks = [
    { label: 'Solutions', id: 'sol' },
    { label: 'Live Mixes', id: 'live-mixes' },
    { label: 'Nonstops', id: 'nonstops' },
    { label: 'News', id: 'news' },
    { label: 'About Me', id: 'about-me' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <nav
        className={`moss-nav ${scrolled || isSubPage ? 'is-scrolled' : ''}`}
        aria-label="Primary Navigation"
      >
        {/* Left Logo: Mossline Hex Badge + DJ EMMA PRO */}
        <button
          type="button"
          onClick={() => goSection('story')}
          className="moss-logo"
        >
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
            <path fill="currentColor" d="M16 2l12 7v14l-12 7-12-7V9z" />
            <path
              fill="#c6f35c"
              d="M16 8c-4 4-5 9-1 16 1-5 4-9 8-11-3 0-5 1-7 3 0-3 0-5 0-8z"
            />
          </svg>
          <span>DJ EMMA PRO</span>
        </button>

        {/* Center Desktop Menu */}
        <div className="moss-menu">
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goSection(item.id)}
            >
              <span>{item.label}</span>
              <i className="moss-chev" />
            </button>
          ))}
        </div>

        {/* Right: Play Indicator (if active), Let's Talk + Admin + Mobile Drawer Toggle */}
        <div className="justify-self-end flex items-center gap-3">
          {currentTrack && (
            <button
              type="button"
              onClick={togglePlay}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#10291a] text-[#c6f35c] text-[10px] font-mono uppercase tracking-wider cursor-pointer"
              title={isPlaying ? `Pause ${currentTrack.title}` : `Resume ${currentTrack.title}`}
            >
              <Music className="w-3 h-3" />
              <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => goSection('contact')}
            className="moss-talk"
          >
            <span>LET&apos;S TALK</span>
            <span className="sq">›</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAdmin();
            }}
            aria-label={isAdmin ? 'Admin Dashboard' : 'DJ Login'}
            title={isAdmin ? 'Admin Dashboard' : 'DJ Admin Login'}
            className="hidden min-[821px]:inline-flex w-8 h-8 rounded bg-[#10291a]/10 hover:bg-[#c6f35c] text-[#10291a] items-center justify-center transition cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
          </button>

          {/* Phone Navigation Toggle (<= 820px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="min-[821px]:hidden w-9 h-9 rounded bg-[#10291a] text-[#c6f35c] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#e7ebe8]/95 backdrop-blur-xl pt-24 pb-8 px-6 overflow-y-auto min-[821px]:hidden flex flex-col justify-between">
          <div className="space-y-2">
            <span className="moss-chip mb-3">DJ EMMA PRO · MENU</span>
            <div className="flex flex-col divide-y divide-[#10291a]/12">
              <button
                type="button"
                onClick={() => goSection('story')}
                className="py-3.5 text-left text-xl font-medium tracking-tight text-[#10291a] hover:text-[#4f8a12] flex items-center justify-between cursor-pointer"
              >
                <span>HOME</span>
                <span className="text-xs font-mono text-[#2c4434]">01</span>
              </button>
              {navLinks.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goSection(item.id)}
                  className="py-3.5 text-left text-xl font-medium tracking-tight text-[#10291a] hover:text-[#4f8a12] flex items-center justify-between cursor-pointer"
                >
                  <span>{item.label.toUpperCase()}</span>
                  <span className="text-xs font-mono text-[#2c4434]">0{idx + 2}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[#10291a]/15 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-3 bg-[#10291a] text-[#c6f35c] font-mono text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAdmin ? 'Admin Dashboard' : 'DJ Admin Login'}</span>
            </button>
            <div className="flex items-center justify-center gap-5 text-[11px] font-mono uppercase tracking-wider text-[#2c4434]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onTabChange('privacy-policy');
                }}
                className="underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onTabChange('terms-conditions');
                }}
                className="underline cursor-pointer"
              >
                Terms
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
