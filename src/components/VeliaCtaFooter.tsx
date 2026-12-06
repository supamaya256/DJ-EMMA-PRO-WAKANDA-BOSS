import React, { useState } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { ArtistInfo, ActiveTab } from '../types';
import { SnapchatIcon, TelegramIcon, resolveSocialLinks } from './SocialIcons';

interface VeliaCtaFooterProps {
  artist: ArtistInfo;
  isAdmin: boolean;
  onJumpToSection: (sectionId: string) => void;
  onTabChange: (tab: ActiveTab) => void;
  onOpenAdmin: () => void;
  onOpenCookiePreferences: () => void;
}

const CTA_BG =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093820_6e4510b1-3415-4522-80ef-8d3f9cebcfa5.png';
const CTA_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261022_054543_cc94675a-b1cc-47a8-8843-c55665b0f33b.mp4';

export const VeliaCtaFooter: React.FC<VeliaCtaFooterProps> = ({
  artist,
  isAdmin,
  onJumpToSection,
  onTabChange,
  onOpenAdmin,
  onOpenCookiePreferences,
}) => {
  const [contactEmailOrPhone, setContactEmailOrPhone] = useState('');
  const [ctaSubmitted, setCtaSubmitted] = useState(false);

  const socials = resolveSocialLinks(artist.socialLinks);

  const handleCtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmailOrPhone.trim()) return;
    const text = encodeURIComponent(
      `Hello DJ EMMA PRO (THE WAKANDA BOSS)! Please connect with me regarding a booking / creative inquiry. My contact: ${contactEmailOrPhone.trim()}`
    );
    const cleanNumber = artist.bookingWhatsapp.replace(/[^0-9]/g, '');
    const a = document.createElement('a');
    a.href = `https://wa.me/${cleanNumber}?text=${text}`;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
    setCtaSubmitted(true);
    window.setTimeout(() => setCtaSubmitted(false), 4500);
  };

  return (
    <section className="s-foot" id="start">
      <div className="wrap">
        {/* Velia CTA Banner */}
        <div className="cta rv rv-scale">
          <video
            className="media"
            id="v-cta"
            src={CTA_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={CTA_BG}
          />
          <img className="media kb" data-fallback="v-cta" src={CTA_BG} alt="" />

          <h2 className="split" data-split>
            Book
            <br />
            The Boss
          </h2>
          <p className="rv" style={{ '--d': '2' } as React.CSSProperties}>
            Share your event date, club venue, or custom DJ drop brief with DJ EMMA PRO and bring
            Wakanda Boss energy to your crowd.
          </p>

          <form
            className="sub rv"
            style={{ '--d': '3' } as React.CSSProperties}
            onSubmit={handleCtaSubmit}
          >
            <input
              type="text"
              required
              aria-label="Email or WhatsApp number"
              placeholder="Drop your email or WhatsApp to book"
              value={contactEmailOrPhone}
              onChange={(e) => setContactEmailOrPhone(e.target.value)}
            />
            <button className="btn-dark" type="submit">
              {ctaSubmitted ? 'Prepared ✓' : 'Book Now'}
            </button>
          </form>
        </div>

        {/* Velia Editorial Footer (#site-footer) */}
        <footer className="foot" id="site-footer">
          <div className="foot-grid">
            <div className="about rv" style={{ '--d': '0' } as React.CSSProperties}>
              <h6>DJ EMMA PRO · {artist.alias}</h6>
              <p>
                {artist.tagline}. Proudly rooted in {artist.origin}, based in {artist.baseLocation}.
                Direct line: {artist.phone} · {artist.email}.
              </p>

              <div className="socials">
                {socials.facebook && (
                  <a
                    href={socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="DJ EMMA PRO Facebook"
                    title="Facebook"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                  </a>
                )}
                {socials.instagram && (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="DJ EMMA PRO Instagram"
                    title="Instagram"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                )}
                {socials.youtube && (
                  <a
                    href={socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="DJ EMMA PRO YouTube"
                    title="YouTube"
                  >
                    <Youtube className="w-3.5 h-3.5" />
                  </a>
                )}
                {socials.snapchat && (
                  <a
                    href={socials.snapchat}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="DJ EMMA PRO Snapchat"
                    title="Snapchat"
                  >
                    <SnapchatIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {socials.telegram && (
                  <a
                    href={socials.telegram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Wakanda Deejays Telegram"
                    title="Telegram"
                  >
                    <TelegramIcon className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="rv" style={{ '--d': '1' } as React.CSSProperties}>
              <h6>Music</h6>
              <ul>
                <li>
                  <button type="button" onClick={() => onJumpToSection('hero')}>
                    Home Showcase
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onJumpToSection('live-mixes')}>
                    Live Mixes
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onJumpToSection('nonstops')}>
                    Nonstop Mixes
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onJumpToSection('news')}>
                    Official News
                  </button>
                </li>
              </ul>
            </div>

            <div className="rv" style={{ '--d': '2' } as React.CSSProperties}>
              <h6>Studio</h6>
              <ul>
                <li>
                  <button type="button" onClick={() => onJumpToSection('gallery')}>
                    Official Gallery
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onJumpToSection('about-me')}>
                    About &amp; Services
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onJumpToSection('contact')}>
                    Bookings &amp; Contact
                  </button>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${artist.bookingWhatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp Direct
                  </a>
                </li>
              </ul>
            </div>

            <div className="rv" style={{ '--d': '3' } as React.CSSProperties}>
              <h6>Platform</h6>
              <ul>
                <li>
                  <button type="button" onClick={onOpenAdmin}>
                    {isAdmin ? 'Admin Dashboard' : 'DJ Admin Login'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onTabChange('privacy-policy')}>
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onTabChange('terms-conditions')}>
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenCookiePreferences}>
                    Cookie Preferences
                  </button>
                </li>
              </ul>
            </div>

            <div className="mark rv" style={{ '--d': '4' } as React.CSSProperties}>
              <svg viewBox="0 0 40 40" width="40" height="40" fill="#2a1a12" aria-hidden="true">
                <path d="M5 5h13v13H5zM22 22h13v13H22z" />
                <path d="M22 5a13 13 0 0 1 13 13H22zM18 35A13 13 0 0 1 5 22h13z" />
              </svg>
            </div>
          </div>

          <div className="legal">
            <button
              type="button"
              onClick={() => onTabChange('privacy-policy')}
              className="cursor-pointer hover:text-[#2a1a12] transition-colors"
            >
              Privacy Policy
            </button>
            <span>&copy; {new Date().getFullYear()} DJ EMMA PRO · THE WAKANDA BOSS</span>
            <button
              type="button"
              onClick={() => onTabChange('terms-conditions')}
              className="cursor-pointer hover:text-[#2a1a12] transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};
