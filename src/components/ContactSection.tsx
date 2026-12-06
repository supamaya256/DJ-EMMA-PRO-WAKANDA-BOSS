import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  MapPin,
  Instagram,
  Youtube,
  Facebook,
} from 'lucide-react';
import { ArtistInfo } from '../types';
import { SnapchatIcon, TelegramIcon, resolveSocialLinks } from './SocialIcons';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  artist: ArtistInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ artist }) => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEventDate, setInquiryEventDate] = useState('');
  const [inquiryService, setInquiryService] = useState('Live Club & Concert DJ Mixing');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const socials = resolveSocialLinks(artist.socialLinks);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello DJ EMMA PRO (THE WAKANDA BOSS)!\n\nI would like to inquire about a booking / creative service:\n- Name: ${inquiryName}\n- Contact: ${inquiryPhone}\n- Service: ${inquiryService}\n- Event Date: ${inquiryEventDate || 'TBD'}\n- Message: ${inquiryMessage}`
    );
    const cleanNumber = artist.bookingWhatsapp.replace(/[^0-9]/g, '');
    const anchor = document.createElement('a');
    anchor.href = `https://wa.me/${cleanNumber}?text=${text}`;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
    setSentSuccess(true);
  };

  return (
    <div className="w-full text-[#2a1a12] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-10">
      <ScrollReveal>
        <div className="border-b border-[rgba(42,26,18,0.1)] pb-6 space-y-2">
          <span className="velia-chip">Official bookings &amp; creative services</span>
          <h2 className="font-normal text-3xl sm:text-5xl text-[#2a1a12] tracking-[-0.035em] leading-[1.02] pt-1">
            Contact DJ EMMA PRO
          </h2>
          <p className="text-sm text-[#5b4a3f] max-w-2xl pt-1 leading-relaxed">
            Direct booking and creative requests for live club sets, events, custom DJ drops, mixtape production, and graphic branding.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Authentic Direct Channels & Socials */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 studio-surface space-y-4">
            <h3 className="font-medium text-lg text-[#2a1a12] tracking-tight">
              Direct Contact Channels
            </h3>

            <a
              href={`https://wa.me/${artist.bookingWhatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-4 rounded-[18px] bg-[#ece3d7]/70 border border-[rgba(42,26,18,0.1)] hover:border-[#d4612f] transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#3b2116] group-hover:bg-[#d4612f] text-[#f2c94c] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#5b4a3f] block">WhatsApp Booking</span>
                <span className="text-sm font-medium text-[#2a1a12] group-hover:text-[#d4612f] transition">
                  {artist.bookingWhatsapp}
                </span>
              </div>
            </a>

            <a
              href={`tel:${artist.phone}`}
              className="flex items-center gap-4 p-4 rounded-[18px] bg-[#ece3d7]/70 border border-[rgba(42,26,18,0.1)] hover:border-[#d4612f] transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#3b2116] group-hover:bg-[#d4612f] text-[#f2c94c] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#5b4a3f] block">Direct Call</span>
                <span className="text-sm font-medium text-[#2a1a12] group-hover:text-[#d4612f] transition">
                  {artist.phone}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${artist.email}`}
              className="flex items-center gap-4 p-4 rounded-[18px] bg-[#ece3d7]/70 border border-[rgba(42,26,18,0.1)] hover:border-[#d4612f] transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#3b2116] group-hover:bg-[#d4612f] text-[#f2c94c] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#5b4a3f] block">Official Email</span>
                <span className="text-sm font-medium text-[#2a1a12] group-hover:text-[#d4612f] transition">
                  {artist.email}
                </span>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-[18px] bg-[#ece3d7]/70 border border-[rgba(42,26,18,0.1)]">
              <div className="w-11 h-11 rounded-xl bg-[#faf5ee] text-[#d4612f] border border-[rgba(42,26,18,0.12)] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-[#5b4a3f] block">Based In</span>
                <span className="text-sm font-medium text-[#2a1a12]">
                  {artist.baseLocation} · Roots in {artist.origin}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              {socials.facebook && (
                <a
                  href={socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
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
                  className="px-3.5 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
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
                  className="px-3.5 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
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
                  className="px-3.5 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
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
                  className="px-3.5 py-2 studio-btn-ink text-xs flex items-center gap-1.5"
                >
                  <TelegramIcon className="w-3.5 h-3.5 text-[#f2c94c]" />
                  <span>Telegram</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Validated Booking Form */}
        <div className="lg:col-span-7 studio-surface p-6 sm:p-8">
          <h3 className="font-medium text-xl text-[#2a1a12] mb-5 tracking-tight">
            Send a Booking or Inquiry Message
          </h3>

          {sentSuccess ? (
            <div className="p-8 rounded-[20px] bg-[#ece3d7] border border-[rgba(42,26,18,0.1)] text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#d4612f] mx-auto" />
              <h4 className="font-medium text-base text-[#2a1a12]">Inquiry Prepared</h4>
              <p className="text-xs text-[#5b4a3f]">
                Your booking message has been prepared for WhatsApp delivery directly to DJ EMMA PRO.
              </p>
              <button
                type="button"
                onClick={() => setSentSuccess(false)}
                className="cursor-pointer studio-btn-ink px-5 py-2.5 text-xs"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#2a1a12] mb-1.5 block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Promoter / Client Name"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.14)] text-xs sm:text-sm text-[#2a1a12] placeholder-[#8a7a6e] focus:outline-none focus:border-[#d4612f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-[#2a1a12] mb-1.5 block">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +256 7XX XXX XXX"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.14)] text-xs sm:text-sm text-[#2a1a12] placeholder-[#8a7a6e] focus:outline-none focus:border-[#d4612f]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#2a1a12] mb-1.5 block">
                    Select Service *
                  </label>
                  <select
                    value={inquiryService}
                    onChange={(e) => setInquiryService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.14)] text-xs sm:text-sm text-[#2a1a12] focus:outline-none focus:border-[#d4612f]"
                  >
                    {artist.services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#2a1a12] mb-1.5 block">
                    Event / Delivery Date
                  </label>
                  <input
                    type="date"
                    value={inquiryEventDate}
                    onChange={(e) => setInquiryEventDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.14)] text-xs sm:text-sm text-[#2a1a12] focus:outline-none focus:border-[#d4612f]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#2a1a12] mb-1.5 block">
                  Event Location &amp; Project Details *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe venue, city, set duration, or DJ drop requirements..."
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.14)] text-xs sm:text-sm text-[#2a1a12] placeholder-[#8a7a6e] focus:outline-none focus:border-[#d4612f]"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer w-full sm:w-auto px-7 py-3.5 studio-btn-ink text-xs flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#f2c94c]" />
                <span>Send inquiry via WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
