import React from 'react';
import {
  FileText,
  ArrowLeft,
  ShieldCheck,
  Music,
  AlertTriangle,
  Scale,
  Copyright,
  Mail,
  CheckCircle2,
} from 'lucide-react';

interface TermsConditionsSectionProps {
  onBackToHome: () => void;
}

export const TermsConditionsSection: React.FC<TermsConditionsSectionProps> = ({ onBackToHome }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-28 space-y-8 text-[#10291a]">
      {/* Top Header & Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[rgba(16,41,26,0.14)]">
        <button
          type="button"
          onClick={onBackToHome}
          className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 studio-btn-ink text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO HOME</span>
        </button>

        <div className="sm:text-right">
          <span className="moss-chip">TERMS OF SERVICE · ARTIST PROTECTION AGREEMENT</span>
          <p className="text-xs text-[#6a7a6f] font-mono mt-1.5">Effective Date: November 12, 2026</p>
        </div>
      </div>

      {/* Hero Title Card */}
      <div className="studio-surface p-6 sm:p-10 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#10291a] text-[#c6f35c] flex items-center justify-center shrink-0">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-mono font-medium tracking-[0.2em] text-[#6a7a6f] uppercase">
              DJ EMMA PRO — THE WAKANDA BOSS
            </span>
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.04em] text-[#10291a] leading-none mt-1">
              Terms &amp; Conditions
            </h1>
          </div>
        </div>
        <p className="text-sm text-[#2c4434] leading-relaxed max-w-3xl">
          These Terms and Conditions constitute a legally binding agreement between you and{' '}
          <strong className="text-[#10291a]">DJ EMMA PRO</strong> governing your access to and use
          of our music streaming platform, news portal, live mixes, and creative audio services. By
          visiting or streaming music from this website, you confirm your unconditional acceptance of
          these terms.
        </p>
      </div>

      {/* Terms Body */}
      <div className="space-y-6 text-sm text-[#2c4434] leading-relaxed">
        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <CheckCircle2 className="w-5 h-5 text-[#4f8a12]" />
            <h2>1. Acceptable Website Usage</h2>
          </div>
          <p>
            You agree to use DJ EMMA PRO solely for lawful, personal, non-commercial entertainment,
            music discovery, and promotional engagement. You agree not to disrupt website
            operations, compromise server stability, or interfere with other visitors&apos;
            listening experience.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Music className="w-5 h-5 text-[#4f8a12]" />
            <h2>2. Music Uploads &amp; Artist Ownership Rights (Core Principle)</h2>
          </div>
          <div className="p-4 rounded-xl bg-[#f6f7f4] border-l-4 border-[#4f8a12] text-[#10291a] text-xs font-semibold">
            STRICT ARTIST PROTECTION: Artists, producers, and rights holders retain 100% full legal
            ownership, copyright, and publishing rights to their original musical compositions,
            master sound recordings, DJ mixes, and cover artwork.
          </div>
          <p>
            By submitting, uploading, or licensing music to DJ EMMA PRO, the contributing artist
            grants DJ EMMA PRO only a non-exclusive, worldwide, royalty-free, revocable license to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Host, transcode, store, and digitally stream the audio files to website visitors.</li>
            <li>Display promotional cover artwork, track titles, and artist biographies.</li>
            <li>Promote the artist&apos;s brand across DJ EMMA PRO social channels, playlists, and event sets.</li>
          </ul>
          <p>
            Artists may request the removal or modification of their uploaded tracks at any time by
            contacting our music operations desk.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Copyright className="w-5 h-5 text-[#4f8a12]" />
            <h2>3. Copyright Protection &amp; DMCA Takedown Procedure</h2>
          </div>
          <p>
            DJ EMMA PRO respects the intellectual property rights of recording artists, songwriters,
            and record labels worldwide. If you are a copyright owner or an agent thereof and
            believe that any audio mix, song, or cover art infringes your copyright, please submit
            an expedited takedown notice containing:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Identification of the copyrighted sound recording or composition claimed to be infringed.</li>
            <li>The exact URL or mix title on our website where the infringing material is located.</li>
            <li>Your full legal name, physical or digital signature, email address, and phone number.</li>
            <li>
              A statement of good faith belief that the disputed use is unauthorized by the
              copyright owner, agent, or the law.
            </li>
          </ul>
          <p>
            Send all infringement notices directly to our designated copyright agent at{' '}
            <a
              href="mailto:supamaya256@gmail.com"
              className="text-[#10291a] underline font-bold hover:text-[#4f8a12]"
            >
              supamaya256@gmail.com
            </a>
            . Upon receipt, infringing material will be expeditiously removed within 24–48 hours.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <ShieldCheck className="w-5 h-5 text-[#4f8a12]" />
            <h2>4. Streaming &amp; Music Downloads</h2>
          </div>
          <p>
            Streamed mixes and permitted promotional audio downloads are provided strictly for your
            personal, non-commercial listening pleasure. You may not re-upload our mixtapes,
            signature DJ drops, or compiled audio packages to paid commercial platforms, streaming
            DSPs, or subscription resale marketplaces without explicit written authorization from DJ
            EMMA PRO.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <FileText className="w-5 h-5 text-[#4f8a12]" />
            <h2>5. Visitor Comments &amp; Community Standards</h2>
          </div>
          <p>
            Visitors are welcomed to post reactions, hype, and reviews on news articles and
            mixtapes. All comments are subject to community moderation. We strictly prohibit:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Hate speech, tribalism, racism, harassment, or threats of violence.</li>
            <li>Spam, commercial advertising links, affiliate schemes, or phishing URLs.</li>
            <li>Defamatory or obscene language targeted at artists or community members.</li>
          </ul>
          <p>
            We reserve the right to delete, edit, or reject comments that violate these guidelines
            without prior notice.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <AlertTriangle className="w-5 h-5 text-[#4f8a12]" />
            <h2>6. Strictly Prohibited Activities</h2>
          </div>
          <p>Users are explicitly prohibited from engaging in:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Automated scraping, crawling, or systematic data extraction from our database or
              audio CDN.
            </li>
            <li>Generating artificial stream counts, bot clicks, or automated page impressions.</li>
            <li>
              Attempting to bypass Supabase Row Level Security (RLS) policies or exploit
              administrative APIs.
            </li>
            <li>
              Reverse engineering or tampering with the client-side audio player or streaming
              pipeline.
            </li>
          </ul>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Scale className="w-5 h-5 text-[#4f8a12]" />
            <h2>7. Third-Party Services &amp; Google AdSense</h2>
          </div>
          <p>
            This website integrates third-party technologies including Google AdSense advertising,
            Supabase Cloud authentication, and content delivery networks. DJ EMMA PRO is not
            responsible for the content, privacy policies, or practices of external third-party
            services.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Mail className="w-5 h-5 text-[#4f8a12]" />
            <h2>8. Legal Notices &amp; Contact</h2>
          </div>
          <p>For legal inquiries, copyright claims, or licensing permissions, reach out directly:</p>
          <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] space-y-1 font-mono text-xs text-[#10291a]">
            <p>
              <span className="text-[#4f8a12] font-bold">Platform:</span> DJ EMMA PRO — THE WAKANDA
              BOSS
            </p>
            <p>
              <span className="text-[#4f8a12] font-bold">Email:</span>{' '}
              <a href="mailto:supamaya256@gmail.com" className="underline font-bold">
                supamaya256@gmail.com
              </a>
            </p>
            <p>
              <span className="text-[#4f8a12] font-bold">Jurisdiction:</span> Kampala / Serere
              District, Republic of Uganda
            </p>
          </div>
        </section>
      </div>

      {/* Bottom Back Button */}
      <div className="text-center pt-4">
        <button
          type="button"
          onClick={onBackToHome}
          className="cursor-pointer px-8 py-3.5 studio-btn-ink text-xs inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO HOME PAGE</span>
        </button>
      </div>
    </div>
  );
};
