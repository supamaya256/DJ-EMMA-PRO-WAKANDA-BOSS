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
    <div className="w-full text-[#10291a] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-10">
      <ScrollReveal>
        <div className="border-b border-[rgba(16,41,26,0.12)] pb-6 space-y-2">
          <span className="moss-chip">08 · OFFICIAL BOOKINGS &amp; CREATIVE SERVICES</span>
          <h2 className="font-medium text-3xl sm:text-5xl text-[#10291a] tracking-[-0.04em] leading-none pt-1">
            Contact DJ EMMA PRO
          </h2>
          <p className="text-sm text-[#4a5a4f] max-w-2xl pt-1 leading-relaxed">
            Direct booking and creative requests for live club sets, events, custom DJ drops, mixtape production, and graphic branding.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Authentic Direct Channels & Socials */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 studio-surface space-y-4">
            <h3 className="font-semibold text-lg text-[#10291a] tracking-tight">
              Direct Contact Channels
            </h3>

            <a
              href={`https://wa.me/${artist.bookingWhatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] hover:border-[#4f8a12] transition group"
            >
              <div className="w-11 h-11 rounded-lg bg-[#10291a] group-hover:bg-[#c6f35c] text-white group-hover:text-[#10291a] flex items-center justify-center shrink-0 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6a7a6f] block">
                  WHATSAPP BOOKING
                </span>
                <span className="text-sm font-semibold text-[#10291a] group-hover:text-[#4f8a12] transition">
                  {artist.bookingWhatsapp}
                </span>
              </div>
            </a>

            <a
              href={`tel:${artist.phone}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] hover:border-[#4f8a12] transition group"
            >
              <div className="w-11 h-11 rounded-lg bg-[#10291a] group-hover:bg-[#c6f35c] text-white group-hover:text-[#10291a] flex items-center justify-center shrink-0 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6a7a6f] block">
                  DIRECT CALL
                </span>
                <span className="text-sm font-semibold text-[#10291a] group-hover:text-[#4f8a12] transition">
                  {artist.phone}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${artist.email}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] hover:border-[#4f8a12] transition group"
            >
              <div className="w-11 h-11 rounded-lg bg-[#10291a] group-hover:bg-[#c6f35c] text-white group-hover:text-[#10291a] flex items-center justify-center shrink-0 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6a7a6f] block">
                  OFFICIAL EMAIL
                </span>
                <span className="text-sm font-semibold text-[#10291a] group-hover:text-[#4f8a12] transition">
                  {artist.email}
                </span>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)]">
              <div className="w-11 h-11 rounded-lg bg-white text-[#4f8a12] border border-[rgba(16,41,26,0.14)] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#6a7a6f] block">
                  BASED IN
                </span>
                <span className="text-sm font-semibold text-[#10291a]">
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
                  <Facebook className="w-3.5 h-3.5" />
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
                  <Instagram className="w-3.5 h-3.5" />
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
                  <Youtube className="w-3.5 h-3.5" />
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
                  <SnapchatIcon className="w-3.5 h-3.5" />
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
                  <TelegramIcon className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right: Validated Booking Form */}
        <div className="lg:col-span-7 studio-surface p-6 sm:p-8">
          <h3 className="font-semibold text-xl text-[#10291a] mb-5 tracking-tight">
            Send a Booking or Inquiry Message
          </h3>

          {sentSuccess ? (
            <div className="p-8 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#4f8a12] mx-auto" />
              <h4 className="font-semibold text-base uppercase text-[#10291a]">Inquiry Prepared</h4>
              <p className="text-xs text-[#4a5a4f]">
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
                  <label className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#10291a] mb-1.5 block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Promoter / Client Name"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f7f4] border border-[rgba(16,41,26,0.16)] text-xs sm:text-sm text-[#10291a] placeholder-[#6a7a6f] focus:outline-none focus:border-[#4f8a12]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#10291a] mb-1.5 block">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +256 7XX XXX XXX"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f7f4] border border-[rgba(16,41,26,0.16)] text-xs sm:text-sm text-[#10291a] placeholder-[#6a7a6f] focus:outline-none focus:border-[#4f8a12]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#10291a] mb-1.5 block">
                    Select Service *
                  </label>
                  <select
                    value={inquiryService}
                    onChange={(e) => setInquiryService(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f7f4] border border-[rgba(16,41,26,0.16)] text-xs sm:text-sm text-[#10291a] focus:outline-none focus:border-[#4f8a12]"
                  >
                    {artist.services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#10291a] mb-1.5 block">
                    Event / Delivery Date
                  </label>
                  <input
                    type="date"
                    value={inquiryEventDate}
                    onChange={(e) => setInquiryEventDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f7f4] border border-[rgba(16,41,26,0.16)] text-xs sm:text-sm text-[#10291a] focus:outline-none focus:border-[#4f8a12]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#10291a] mb-1.5 block">
                  Event Location &amp; Project Details *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe venue, city, set duration, or DJ drop requirements..."
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[#f6f7f4] border border-[rgba(16,41,26,0.16)] text-xs sm:text-sm text-[#10291a] placeholder-[#6a7a6f] focus:outline-none focus:border-[#4f8a12]"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer w-full sm:w-auto px-8 py-4 studio-btn-ink text-xs flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>SEND INQUIRY VIA WHATSAPP</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
