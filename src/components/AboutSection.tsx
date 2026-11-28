import React, { useState } from 'react';
import { ArtistInfo } from '../types';
import { SnapchatIcon, TelegramIcon, resolveSocialLinks } from './SocialIcons';
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Disc,
  Radio,
  Palette,
  Headphones,
  Instagram,
  Youtube,
  Facebook,
  X,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface AboutSectionProps {
  artist: ArtistInfo;
  isAdmin: boolean;
  onOpenEditArtist: () => void;
}

const PORTRAIT_GALLERY = [
  {
    src: '/assets/aistudio/1000355629_1467eab5.png',
    caption: 'DJ EMMA PRO · Wakanda Edition Portrait',
  },
  {
    src: '/assets/aistudio/download_036376fa.jpg',
    caption: 'DJ EMMA PRO · Official Studio Look',
  },
  {
    src: '/assets/aistudio/file_000000004a80821193402a6d1202b9b2_20123475.png',
    caption: 'DJ EMMA PRO · Serere to Kampala Showcase',
  },
  {
    src: '/assets/aistudio/Glossy_DJ_Emma_Pro_Emblem__1__be0e7f62.png',
    caption: 'DJ EMMA PRO · Official Creative Emblem',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  artist,
  isAdmin,
  onOpenEditArtist,
}) => {
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const socials = resolveSocialLinks(artist.socialLinks);

  const getServiceIcon = (title: string) => {
    const lower = title.toLowerCase();
    if (lower.includes('drop') || lower.includes('intro')) return Radio;
    if (lower.includes('design') || lower.includes('brand')) return Palette;
    if (lower.includes('mix') || lower.includes('master')) return Headphones;
    return Disc;
  };

  return (
    <div className="w-full text-[#10291a] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-16">
      {/* Main Artist Profile & Biography Hero */}
      <ScrollReveal>
        <section className="relative bg-[#ffffff] border border-[rgba(16,41,26,0.12)] rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Personal Portrait Column */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-4">
              <div className="relative w-full max-w-sm rounded-xl border border-[rgba(16,41,26,0.16)] bg-[#f6f7f4] p-2.5">
                <img
                  src="/assets/aistudio/1000355629_1467eab5.png"
                  alt="DJ EMMA PRO - The Wakanda Boss"
                  className="w-full h-auto object-cover rounded-lg"
                />
                <div className="p-3 bg-[#e7ebe8] rounded-lg border border-[rgba(16,41,26,0.1)] mt-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono tracking-[0.16em] text-[#4f8a12] font-semibold uppercase block">
                      EASTERN UGANDA ROOTS
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#10291a] uppercase">
                      SERERE → KAMPALA
                    </span>
                  </div>
                  <span className="moss-chip">UGANDA</span>
                </div>
              </div>
            </div>

            {/* Right Biography, Roots & Career */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="moss-chip">07 · OFFICIAL ARTIST BIOGRAPHY</span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={onOpenEditArtist}
                    className="cursor-pointer px-4 py-1.5 studio-btn-ink text-xs"
                  >
                    EDIT BIOGRAPHY &amp; CONTACTS
                  </button>
                )}
              </div>

              <div>
                <h2 className="font-medium text-3xl sm:text-5xl text-[#10291a] tracking-[-0.04em] leading-[0.95]">
                  {artist.stageName}
                </h2>
                <p className="font-mono text-xs sm:text-sm font-medium tracking-[0.14em] text-[#4f8a12] uppercase mt-2">
                  {artist.alias} · {artist.tagline}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.1)]">
                <p className="text-[#2c4434] text-sm sm:text-base leading-relaxed">
                  {artist.bio}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.1)] flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#4f8a12] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-[#6a7a6f] uppercase tracking-[0.18em] block">
                      ORIGIN
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#10291a]">
                      {artist.origin}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.1)] flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#10291a] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-[#6a7a6f] uppercase tracking-[0.18em] block">
                      CURRENT BASE
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#10291a]">
                      {artist.baseLocation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#4a5a4f] uppercase tracking-[0.14em]">
                <span>DJ Mixing</span>
                <span className="text-[#4f8a12]">·</span>
                <span>Music Entertainment</span>
                <span className="text-[#4f8a12]">·</span>
                <span>Graphic Design</span>
                <span className="text-[#4f8a12]">·</span>
                <span>Creative Branding</span>
                <span className="text-[#4f8a12]">·</span>
                <span>Professional DJ Drops</span>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* DJ Background, Music Career & Graphic Design Expertise */}
      <section className="space-y-8">
        <div className="space-y-2 border-b border-[rgba(16,41,26,0.12)] pb-4">
          <span className="moss-mono text-[#4f8a12]">CRAFT &amp; CREATIVE SERVICES</span>
          <h3 className="font-medium text-2xl sm:text-4xl text-[#10291a] tracking-[-0.03em]">
            DJ Career &amp; Creative Expertise
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {artist.services.map((service, index) => {
            const Icon = getServiceIcon(service.title);
            return (
              <ScrollReveal key={service.id || index} delayMs={index * 60}>
                <div className="h-full rounded-xl bg-[#ffffff] border border-[rgba(16,41,26,0.12)] hover:border-[#10291a] p-6 transition-colors flex flex-col justify-between">
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-[#10291a] text-[#c6f35c] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-semibold text-[#10291a] leading-snug">
                      {service.title}
                    </h4>
                    <p className="text-xs text-[#4a5a4f] mt-2 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                  <span className="pt-4 mt-4 border-t border-[rgba(16,41,26,0.1)] font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#4f8a12] font-medium">
                    Available for Booking
                  </span>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Social Media Links & Quick Booking Grid */}
      <section className="bg-[#ffffff] border border-[rgba(16,41,26,0.12)] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-3">
          <span className="moss-chip">BOOKINGS &amp; SOCIAL CHANNELS</span>
          <h3 className="font-medium text-2xl sm:text-3xl text-[#10291a] tracking-[-0.03em]">
            Connect with DJ EMMA PRO
          </h3>
          <p className="text-xs sm:text-sm text-[#4a5a4f] leading-relaxed">
            Follow on social platforms for live updates or contact directly for club sets, concerts, custom drops, and creative design projects.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {socials.facebook && (
              <a
                href={socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </a>
            )}
            {socials.instagram && (
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            )}
            {socials.youtube && (
              <a
                href={socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>YouTube</span>
              </a>
            )}
            {socials.snapchat && (
              <a
                href={socials.snapchat}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
              >
                <SnapchatIcon className="w-3.5 h-3.5" />
                <span>Snapchat</span>
              </a>
            )}
            {socials.telegram && (
              <a
                href={socials.telegram}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
              >
                <TelegramIcon className="w-3.5 h-3.5" />
                <span>Telegram</span>
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <a
            href={`https://wa.me/${artist.bookingWhatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] hover:border-[#4f8a12] transition space-y-1"
          >
            <MessageSquare className="w-5 h-5 text-[#4f8a12]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#6a7a6f] block">
              WHATSAPP
            </span>
            <span className="font-semibold text-[#10291a] block">{artist.bookingWhatsapp}</span>
          </a>

          <a
            href={`tel:${artist.phone}`}
            className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] hover:border-[#4f8a12] transition space-y-1"
          >
            <Phone className="w-5 h-5 text-[#4f8a12]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#6a7a6f] block">
              DIRECT PHONE
            </span>
            <span className="font-semibold text-[#10291a] block">{artist.phone}</span>
          </a>

          <a
            href={`mailto:${artist.email}`}
            className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] hover:border-[#4f8a12] transition space-y-1"
          >
            <Mail className="w-5 h-5 text-[#4f8a12]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#6a7a6f] block">
              EMAIL
            </span>
            <span className="font-semibold text-[#10291a] truncate block">{artist.email}</span>
          </a>
        </div>
      </section>

      {/* Photographs Quick Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {PORTRAIT_GALLERY.map((photo) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setPreviewSrc(photo.src)}
            className="group cursor-pointer text-left studio-surface overflow-hidden hover:border-[#10291a] transition"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#dfe3e0]">
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-contain sm:object-cover object-top img-smooth-zoom"
              />
            </div>
            <div className="p-3 font-mono text-[10.5px] font-medium uppercase text-[#10291a] group-hover:text-[#4f8a12] transition truncate">
              {photo.caption}
            </div>
          </button>
        ))}
      </div>

      {/* Preview Lightbox */}
      {previewSrc && (
        <div
          onClick={() => setPreviewSrc(null)}
          className="fixed inset-0 z-50 bg-[#10291a]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setPreviewSrc(null)}
            aria-label="Close preview"
            className="cursor-pointer absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#10291a] hover:bg-[#c6f35c] flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={previewSrc}
            alt="DJ EMMA PRO Portrait Preview"
            className="max-w-full max-h-[85vh] object-contain rounded-lg border-2 border-[#c6f35c]/70"
          />
        </div>
      )}
    </div>
  );
};
