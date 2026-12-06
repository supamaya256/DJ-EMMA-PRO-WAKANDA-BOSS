import React, { useState, useEffect } from 'react';
import { Play, Pause, Lock } from 'lucide-react';
import { ActiveTab } from '../types';
import { useAudio } from '../context/AudioContext';

interface VeliaNavProps {
  isAdmin: boolean;
  isSubPage: boolean;
  onJumpToSection: (sectionId: string) => void;
  onTabChange: (tab: ActiveTab) => void;
  onOpenAdmin: () => void;
}

const VELIA_MARK = (
  <svg viewBox="0 0 40 40" fill="#2a1a12" aria-hidden="true">
    <path d="M5 5h13v13H5zM22 22h13v13H22z" />
    <path d="M22 5a13 13 0 0 1 13 13H22zM18 35A13 13 0 0 1 5 22h13z" />
  </svg>
);

export const VeliaNav: React.FC<VeliaNavProps> = ({
  isAdmin,
  isSubPage,
  onJumpToSection,
  onTabChange,
  onOpenAdmin,
}) => {
  const { currentTrack, isPlaying, togglePlay } = useAudio();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  const handleLink = (sectionId: string) => {
    setMenuOpen(false);
    if (isSubPage) {
      onTabChange('home');
      window.setTimeout(() => onJumpToSection(sectionId), 120);
      return;
    }
    onJumpToSection(sectionId);
  };

  return (
    <>
      <header className={`nav ${scrolled || isSubPage ? 'scrolled' : ''}`} id="nav">
        <div className="wrap">
          {/* Left Pill Links */}
          <nav className="nav-l" aria-label="Primary navigation">
            <button type="button" className="pill" onClick={() => handleLink('hero')}>
              Home
            </button>
            <button type="button" className="pill" onClick={() => handleLink('live-mixes')}>
              Live Mixes
            </button>
            <button type="button" className="pill" onClick={() => handleLink('nonstops')}>
              Nonstops
            </button>
            <button type="button" className="pill" onClick={() => handleLink('news')}>
              News
            </button>
            <button type="button" className="pill" onClick={() => handleLink('about-me')}>
              About Me
            </button>
            <button type="button" className="pill" onClick={() => handleLink('gallery')}>
              Gallery
            </button>
          </nav>

          {/* Center Rotating Emblem Mark */}
          <button
            type="button"
            className="logo"
            aria-label="DJ EMMA PRO Home"
            title="DJ EMMA PRO — THE WAKANDA BOSS"
            onClick={() => handleLink('hero')}
          >
            {VELIA_MARK}
          </button>

          {/* Right Controls */}
          <div className="nav-r">
            {currentTrack && (
              <button
                type="button"
                onClick={togglePlay}
                className="pill"
                aria-label={isPlaying ? 'Pause active mix' : 'Play active mix'}
                title={currentTrack.title}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 mr-1.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 mr-1.5 fill-current" />
                )}
                <span>{isPlaying ? 'Playing' : 'Resume'}</span>
              </button>
            )}

            <button
              type="button"
              className="lang"
              onClick={() => {
                setMenuOpen(false);
                onOpenAdmin();
              }}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{isAdmin ? 'Admin' : 'DJ Login'}</span>
            </button>

            <button
              type="button"
              className="btn-dark"
              onClick={() => handleLink('contact')}
            >
              Contact
            </button>

            <button
              type="button"
              className="burger"
              id="burger"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Frosted Overlay */}
      <div className="mmenu" id="mmenu" aria-hidden={!menuOpen}>
        <button type="button" className="mmenu-link" onClick={() => handleLink('hero')}>
          HOME
        </button>
        <button type="button" className="mmenu-link" onClick={() => handleLink('live-mixes')}>
          LIVE MIXES
        </button>
        <button type="button" className="mmenu-link" onClick={() => handleLink('nonstops')}>
          NONSTOP MIXES
        </button>
        <button type="button" className="mmenu-link" onClick={() => handleLink('news')}>
          NEWS
        </button>
        <button type="button" className="mmenu-link" onClick={() => handleLink('about-me')}>
          ABOUT ME
        </button>
        <button type="button" className="mmenu-link" onClick={() => handleLink('gallery')}>
          GALLERY
        </button>
        <button type="button" className="mmenu-link" onClick={() => handleLink('contact')}>
          CONTACT
        </button>
        <button
          type="button"
          className="btn-dark mt-4"
          onClick={() => {
            setMenuOpen(false);
            onOpenAdmin();
          }}
        >
          {isAdmin ? 'Open Admin Dashboard' : 'DJ Admin Login'}
        </button>
      </div>
    </>
  );
};
