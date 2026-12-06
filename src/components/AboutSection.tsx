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
    src: '/assets/aistudio/Serious_Young_Man_in_Thrasher_Shirt_717e5736.png',
    caption: 'DJ EMMA PRO · Editorial Feature',
  },
  {
    src: '/assets/aistudio/download_036376fa.jpg',
    caption: 'DJ EMMA PRO · Official Studio Look',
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
    <div className="w-full text-[#2a1a12] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-16">
      {/* Main Artist Profile & Biography Card */}
      <ScrollReveal>
        <section className="relative bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] rounded-[28px] p-6 sm:p-10 shadow-[0_24px_60px_-40px_rgba(42,26,18,0.3)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Massive Personal Portrait Column */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-4">
              <div className="relative w-full max-w-md rounded-[24px] border border-[rgba(42,26,18,0.12)] bg-[#ece3d7] p-3">
                <img
                  src="/assets/aistudio/1000355629_1467eab5.png"
                  alt="DJ EMMA PRO - The Wakanda Boss"
                  className="w-full h-auto object-cover rounded-[18px]"
                />
                <div className="p-3.5 bg-[#faf5ee] rounded-[16px] border border-[rgba(42,26,18,0.08)] mt-3 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-medium text-[#d4612f] block">
                      Eastern Uganda roots
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#2a1a12]">
                      Serere District → Kampala
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#5b4a3f]">Uganda</span>
                </div>
              </div>
            </div>

            {/* Right Biography, Roots & Career */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="velia-chip">Official artist biography</span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={onOpenEditArtist}
                    className="cursor-pointer px-4 py-1.5 studio-btn-ink text-xs"
                  >
                    Edit Biography &amp; Contacts
                  </button>
                )}
              </div>

              <div>
                <h2 className="font-normal text-3xl sm:text-5xl text-[#2a1a12] tracking-[-0.035em] leading-[1.02]">
                  {artist.stageName}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-[#d4612f] mt-2">
                  {artist.alias} · {artist.tagline}
                </p>
              </div>

              <div className="p-5 rounded-[20px] bg-[#ece3d7]/75 border border-[rgba(42,26,18,0.08)]">
                <p className="text-[#2a1a12]/90 text-sm sm:text-base leading-relaxed">
                  {artist.bio}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-[18px] bg-[#ece3d7]/60 border border-[rgba(42,26,18,0.08)] flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#d4612f] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#5b4a3f] block">
                      Origin
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#2a1a12]">
                      {artist.origin}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-[18px] bg-[#ece3d7]/60 border border-[rgba(42,26,18,0.08)] flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#3b2116] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#5b4a3f] block">
                      Current Base
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#2a1a12]">
                      {artist.baseLocation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5b4a3f]">
                <span>DJ Mixing</span>
                <span className="text-[#d4612f]">·</span>
                <span>Music Entertainment</span>
                <span className="text-[#d4612f]">·</span>
                <span>Graphic Design</span>
                <span className="text-[#d4612f]">·</span>
                <span>Creative Branding</span>
                <span className="text-[#d4612f]">·</span>
                <span>Professional DJ Drops</span>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* DJ Background, Music Career & Graphic Design Expertise */}
      <section className="space-y-8">
        <div className="space-y-1.5 border-b border-[rgba(42,26,18,0.1)] pb-4">
          <span className="velia-chip">Craft &amp; creative services</span>
          <h3 className="font-normal text-2xl sm:text-4xl text-[#2a1a12] tracking-[-0.03em]">
            DJ Career &amp; Creative Expertise
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {artist.services.map((service, index) => {
            const Icon = getServiceIcon(service.title);
            return (
              <ScrollReveal key={service.id || index} delayMs={index * 60}>
                <div className="h-full rounded-[24px] bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] hover:border-[#3b2116] p-6 transition-colors flex flex-col justify-between">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#3b2116] text-[#f2c94c] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-medium text-[#2a1a12] leading-snug">
                      {service.title}
                    </h4>
                    <p className="text-xs text-[#5b4a3f] mt-2 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                  <span className="pt-4 mt-4 border-t border-[rgba(42,26,18,0.08)] text-xs text-[#d4612f] font-medium">
                    Available for Booking
                  </span>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Social Media Links & Quick Booking Grid */}
      <section className="bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] rounded-[28px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-3">
          <span className="velia-chip">Bookings &amp; social channels</span>
          <h3 className="font-normal text-2xl sm:text-3xl text-[#2a1a12] tracking-[-0.03em]">
            Connect with DJ EMMA PRO
          </h3>
          <p className="text-xs sm:text-sm text-[#5b4a3f] leading-relaxed">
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
                <Facebook className="w-3.5 h-3.5 text-[#f2c94c]" />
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
                <Instagram className="w-3.5 h-3.5 text-[#f2c94c]" />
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
                <Youtube className="w-3.5 h-3.5 text-[#f2c94c]" />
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
                <SnapchatIcon className="w-3.5 h-3.5 text-[#f2c94c]" />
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
                <TelegramIcon className="w-3.5 h-3.5 text-[#f2c94c]" />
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
            className="p-4 rounded-[18px] bg-[#ece3d7]/65 border border-[rgba(42,26,18,0.1)] hover:border-[#d4612f] transition space-y-1"
          >
            <MessageSquare className="w-5 h-5 text-[#d4612f]" />
            <span className="text-[11px] text-[#5b4a3f] block">WhatsApp</span>
            <span className="font-medium text-[#2a1a12] block">{artist.bookingWhatsapp}</span>
          </a>

          <a
            href={`tel:${artist.phone}`}
            className="p-4 rounded-[18px] bg-[#ece3d7]/65 border border-[rgba(42,26,18,0.1)] hover:border-[#d4612f] transition space-y-1"
          >
            <Phone className="w-5 h-5 text-[#d4612f]" />
            <span className="text-[11px] text-[#5b4a3f] block">Direct Phone</span>
            <span className="font-medium text-[#2a1a12] block">{artist.phone}</span>
          </a>

          <a
            href={`mailto:${artist.email}`}
            className="p-4 rounded-[18px] bg-[#ece3d7]/65 border border-[rgba(42,26,18,0.1)] hover:border-[#d4612f] transition space-y-1"
          >
            <Mail className="w-5 h-5 text-[#d4612f]" />
            <span className="text-[11px] text-[#5b4a3f] block">Email</span>
            <span className="font-medium text-[#2a1a12] truncate block">{artist.email}</span>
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
            className="group cursor-pointer text-left studio-surface overflow-hidden hover:border-[#3b2116] transition"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#ece3d7]">
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover object-top img-smooth-zoom"
              />
            </div>
            <div className="p-3 text-xs font-medium text-[#2a1a12] group-hover:text-[#d4612f] transition truncate">
              {photo.caption}
            </div>
          </button>
        ))}
      </div>

      {/* Preview Lightbox */}
      {previewSrc && (
        <div
          onClick={() => setPreviewSrc(null)}
          className="fixed inset-0 z-50 bg-[#2a1a12]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setPreviewSrc(null)}
            aria-label="Close preview"
            className="cursor-pointer absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f6f0e7] text-[#2a1a12] hover:bg-[#f2c94c] flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={previewSrc}
            alt="DJ EMMA PRO Portrait Preview"
            className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-white/25"
          />
        </div>
      )}
    </div>
  );
};
