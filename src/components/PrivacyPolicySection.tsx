import React from 'react';
import {
  Shield,
  ArrowLeft,
  Lock,
  FileText,
  CheckCircle2,
  Cookie,
  Database,
  Mail,
  ExternalLink,
  Users,
  AlertCircle,
} from 'lucide-react';

interface PrivacyPolicySectionProps {
  onBackToHome: () => void;
}

export const PrivacyPolicySection: React.FC<PrivacyPolicySectionProps> = ({ onBackToHome }) => {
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
          <span className="moss-chip">LEGAL COMPLIANCE · GOOGLE ADSENSE READY</span>
          <p className="text-xs text-[#6a7a6f] font-mono mt-1.5">Effective Date: November 12, 2026</p>
        </div>
      </div>

      {/* Hero Title Card */}
      <div className="studio-surface p-6 sm:p-10 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#10291a] text-[#c6f35c] flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-mono font-medium tracking-[0.2em] text-[#6a7a6f] uppercase">
              DJ EMMA PRO — THE WAKANDA BOSS
            </span>
            <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.04em] text-[#10291a] leading-none mt-1">
              Privacy Policy
            </h1>
          </div>
        </div>
        <p className="text-sm text-[#2c4434] leading-relaxed max-w-3xl">
          Welcome to the official website of{' '}
          <strong className="text-[#10291a]">DJ EMMA PRO – THE WAKANDA BOSS</strong> (
          <span className="text-[#4f8a12] font-semibold">djemmapro.online</span>). Your privacy,
          transparency, and data sovereignty are paramount to us. This Privacy Policy details our
          comprehensive standards for data protection, Supabase cloud security, cookie usage,
          advertising disclosures, and your statutory rights under global data privacy frameworks
          (including GDPR, CCPA/CPRA, and the Uganda Data Protection and Privacy Act).
        </p>
      </div>

      {/* Policy Sections */}
      <div className="space-y-6 text-sm text-[#2c4434] leading-relaxed">
        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <FileText className="w-5 h-5 text-[#4f8a12]" />
            <h2>1. Information We Collect from Visitors</h2>
          </div>
          <p>
            When you browse, listen to live mixes, stream nonstops, post comments, or interact with
            DJ EMMA PRO, we may process:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[#10291a]">Voluntary User Input:</strong> Display names and
              commentary submitted through public comment forms, feedback, or booking inquiries.
            </li>
            <li>
              <strong className="text-[#10291a]">Device &amp; Technical Identifiers:</strong>{' '}
              Randomly generated pseudonymous client identifiers (
              <code className="text-[#4f8a12] text-xs font-mono">visitorId</code>) stored in your
              local browser storage to prevent fraudulent duplicate voting, spam, and track like
              states across page visits without requiring personal account creation.
            </li>
            <li>
              <strong className="text-[#10291a]">Usage &amp; Telemetry:</strong> Anonymized stream
              play counts, audio scrub preferences, and browser user agent for responsive layout
              rendering.
            </li>
          </ul>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Lock className="w-5 h-5 text-[#4f8a12]" />
            <h2>2. User Registration, Authentication &amp; Supabase Cloud Security</h2>
          </div>
          <p>
            Public visitors can enjoy all music, news, and comments freely without registering an
            account. Administrative access to upload music, manage news, and update artist profiles
            is restricted to verified administrators:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[#10291a]">Supabase Cloud PostgreSQL:</strong> Content is
              securely stored in Supabase Cloud with Row Level Security (RLS) policies enforcing
              zero-trust access control.
            </li>
            <li>
              <strong className="text-[#10291a]">JWT Token Architecture:</strong> Authenticated
              sessions use cryptographically signed JSON Web Tokens (JWT) verified via PostgreSQL
              Security Definer functions.
            </li>
            <li>
              <strong className="text-[#10291a]">Zero Password Exposure:</strong> Secret keys and
              administrative database passwords are never exposed in client-side code or browser
              network traffic.
            </li>
          </ul>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Database className="w-5 h-5 text-[#4f8a12]" />
            <h2>3. Music Uploads, Audio Files &amp; Artist Profiles</h2>
          </div>
          <p>
            Original audio mixes, nonstop mixtapes, and cover artwork are hosted across
            high-performance cloud storage buckets (
            <code className="text-[#4f8a12] text-xs font-mono">audio-files</code>,{' '}
            <code className="text-[#4f8a12] text-xs font-mono">artwork-images</code>,{' '}
            <code className="text-[#4f8a12] text-xs font-mono">news-images</code>). Artists retain
            100% full intellectual property ownership of their master sound recordings and original
            creative works.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Users className="w-5 h-5 text-[#4f8a12]" />
            <h2>4. Likes, Comments &amp; Community Interactions</h2>
          </div>
          <p>
            When you click like on a mix or news article, your vote is recorded atomically via
            Supabase database functions (
            <code className="text-[#4f8a12] text-xs font-mono">toggle_post_like</code>,{' '}
            <code className="text-[#4f8a12] text-xs font-mono">toggle_mix_like</code>) to keep
            aggregate counters accurate in real time. Comments submitted to the website are publicly
            viewable by visitors. We moderate abusive, defamatory, or unlawful submissions.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Cookie className="w-5 h-5 text-[#4f8a12]" />
            <h2>5. Cookies, Google AdSense &amp; Advertising Disclosures</h2>
          </div>
          <p>
            Our website uses cookies and similar tracking technologies to ensure flawless audio
            playback and support free access through legitimate, family-friendly advertising via{' '}
            <strong className="text-[#10291a]">Google AdSense</strong>.
          </p>
          <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] space-y-2 text-xs">
            <h3 className="font-semibold text-[#4f8a12] uppercase">
              Google AdSense &amp; Third-Party Vendor Cookies:
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-[#2c4434]">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based on a
                user&apos;s prior visits to this website or other websites across the Internet.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to
                our users based on their visit to our site and/or other sites on the Internet.
              </li>
              <li>
                Users may opt out of personalized advertising by visiting{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#10291a] underline font-semibold inline-flex items-center gap-1 hover:text-[#4f8a12]"
                >
                  Google Ads Settings <ExternalLink className="w-3 h-3" />
                </a>
                .
              </li>
              <li>
                To learn how Google manages data in advertising products, review{' '}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#10291a] underline font-semibold inline-flex items-center gap-1 hover:text-[#4f8a12]"
                >
                  How Google Uses Information from Sites or Apps That Use Our Services{' '}
                  <ExternalLink className="w-3 h-3" />
                </a>
                .
              </li>
            </ul>
          </div>
          <p>
            Depending on your jurisdiction (such as the European Economic Area or UK),
            non-personalized ads or consent-managed ads will be displayed in compliance with the
            Google EU User Consent Policy and IAB TCF framework.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <CheckCircle2 className="w-5 h-5 text-[#4f8a12]" />
            <h2>6. Data Retention, Your Rights &amp; Deletion Requests</h2>
          </div>
          <p>
            We do not sell, rent, or monetize your personal information to third-party data
            brokers. You retain absolute rights under data protection laws to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Request access to any personal data associated with your interaction.</li>
            <li>Request immediate deletion or redaction of comments you have published.</li>
            <li>
              Clear cached visitor keys and cookie preferences at any time in your browser
              settings.
            </li>
          </ul>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <AlertCircle className="w-5 h-5 text-[#4f8a12]" />
            <h2>7. Children&apos;s Privacy Protection (COPPA)</h2>
          </div>
          <p>
            Our website is tailored for music fans, nightlife enthusiasts, and general entertainment
            audiences. We do not knowingly collect personal identifiable information from children
            under the age of 13. If you believe a minor has submitted personal information, please
            notify us immediately for prompt deletion.
          </p>
        </section>

        <section className="studio-surface p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-[#10291a] uppercase">
            <Mail className="w-5 h-5 text-[#4f8a12]" />
            <h2>8. Privacy Contact &amp; Complaints</h2>
          </div>
          <p>
            For privacy inquiries, data deletion requests, or questions regarding our Google AdSense
            compliance, please contact our designated privacy officer:
          </p>
          <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] space-y-1 font-mono text-xs text-[#10291a]">
            <p>
              <span className="text-[#4f8a12] font-bold">Artist / Platform:</span> DJ EMMA PRO —
              THE WAKANDA BOSS
            </p>
            <p>
              <span className="text-[#4f8a12] font-bold">Email:</span>{' '}
              <a href="mailto:supamaya256@gmail.com" className="underline font-bold">
                supamaya256@gmail.com
              </a>
            </p>
            <p>
              <span className="text-[#4f8a12] font-bold">WhatsApp / Booking:</span> +256 788 123 456
            </p>
            <p>
              <span className="text-[#4f8a12] font-bold">Headquarters:</span> Kampala &amp; Serere
              District, Teso Region, Eastern Uganda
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
