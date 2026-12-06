import React, { useState, useEffect } from 'react';
import { Cookie, X, Settings2 } from 'lucide-react';

interface CookieConsentBannerProps {
  onNavigateToPrivacy: () => void;
  isOpenPreferences?: boolean;
  onClosePreferences?: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  onNavigateToPrivacy,
  isOpenPreferences = false,
  onClosePreferences,
}) => {
  const [hasConsented, setHasConsented] = useState<boolean>(true);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsCookies, setAnalyticsCookies] = useState(true);
  const [advertisingCookies, setAdvertisingCookies] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('dj_emma_cookie_consent');
      if (!stored) {
        setHasConsented(false);
      } else {
        const parsed = JSON.parse(stored);
        setAnalyticsCookies(parsed.analytics ?? true);
        setAdvertisingCookies(parsed.advertising ?? true);
      }
    } catch {
      setHasConsented(false);
    }
  }, []);

  useEffect(() => {
    if (isOpenPreferences) {
      setShowPreferences(true);
    }
  }, [isOpenPreferences]);

  const saveConsent = (analytics: boolean, advertising: boolean) => {
    const preferences = {
      essential: true,
      analytics,
      advertising,
      timestamp: new Date().toISOString(),
    };
    try {
      localStorage.setItem('dj_emma_cookie_consent', JSON.stringify(preferences));
    } catch {}
    setAnalyticsCookies(analytics);
    setAdvertisingCookies(advertising);
    setHasConsented(true);
    setShowPreferences(false);
    onClosePreferences?.();
  };

  const handleAcceptAll = () => {
    saveConsent(true, true);
  };

  const handleDeclineNonEssential = () => {
    saveConsent(false, false);
  };

  if (hasConsented && !showPreferences) return null;

  return (
    <>
      {/* 1. Bottom Cookie Notification Banner */}
      {!hasConsented && !showPreferences && (
        <aside
          aria-label="Cookie and Privacy Consent"
          className="fixed bottom-4 inset-x-4 max-w-5xl mx-auto z-40 p-4 sm:p-5 rounded-[24px] bg-[#faf5ee]/95 backdrop-blur-xl border border-[rgba(42,26,18,0.16)] text-[#2a1a12] shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-left">
              <div className="w-9 h-9 rounded-xl bg-[#3b2116] text-[#f2c94c] flex items-center justify-center shrink-0 mt-0.5">
                <Cookie className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-[#2a1a12]">
                    Cookie &amp; Advertising Notice
                  </span>
                  <span className="text-[11px] font-medium text-[#d4612f]">
                    · Google AdSense Ready
                  </span>
                </div>
                <p className="text-xs text-[#5b4a3f] leading-relaxed max-w-3xl">
                  We and verified advertising partners (including{' '}
                  <strong className="text-[#2a1a12]">Google AdSense</strong>) use cookies and
                  anonymous device identifiers to keep music streaming free, analyze traffic, and
                  deliver non-intrusive, relevant advertisements in compliance with the Google
                  Publisher and EU User Consent policies.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 w-full md:w-auto justify-end">
              <button
                type="button"
                onClick={onNavigateToPrivacy}
                className="cursor-pointer px-3 py-1.5 text-xs text-[#2a1a12] hover:text-[#d4612f] transition underline underline-offset-4 font-medium"
              >
                Learn more
              </button>

              <button
                type="button"
                onClick={() => setShowPreferences(true)}
                className="cursor-pointer px-3.5 py-2 studio-btn-outline text-xs"
              >
                Preferences
              </button>

              <button
                type="button"
                onClick={handleDeclineNonEssential}
                className="cursor-pointer px-3.5 py-2 rounded-full bg-[#ece3d7] hover:bg-[#e3d6c6] text-[#2a1a12] text-xs font-medium transition"
              >
                Decline Non-Essential
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="cursor-pointer px-5 py-2 studio-btn-ink text-xs"
              >
                Accept all
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* 2. Granular Cookie Preferences Modal */}
      {showPreferences && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2a1a12]/70 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-[26px] bg-[#faf5ee] p-6 sm:p-8 text-[#2a1a12] shadow-2xl border border-[rgba(42,26,18,0.16)] space-y-5 max-h-[90vh] overflow-y-auto scrollbar-none">
            <button
              type="button"
              onClick={() => {
                setShowPreferences(false);
                onClosePreferences?.();
              }}
              aria-label="Close cookie preferences"
              className="cursor-pointer absolute top-4 right-4 w-8 h-8 rounded-full bg-[#ece3d7] hover:bg-[#d4612f] text-[#2a1a12] hover:text-white flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#3b2116] text-[#f2c94c] flex items-center justify-center shrink-0">
                <Settings2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-medium tracking-tight text-[#2a1a12]">
                  Cookie &amp; Advertising Preferences
                </h3>
                <p className="text-xs text-[#5b4a3f]">
                  Manage how DJ EMMA PRO and third-party vendors process data.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-xs">
              <div className="p-4 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.1)] flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-[#2a1a12]">Essential Platform Cookies</span>
                    <span className="text-[11px] font-medium text-[#d4612f]">· Always active</span>
                  </div>
                  <p className="text-[#5b4a3f] text-xs">
                    Required for core website security, audio playback continuity, and administrator sessions.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.1)] flex items-center justify-between gap-3">
                <div className="space-y-1 pr-2">
                  <span className="font-medium text-[#2a1a12]">Analytics &amp; Stream Counting</span>
                  <p className="text-[#5b4a3f] text-xs">
                    Measures popular DJ mixes and overall listener counts to improve future mixtapes.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={analyticsCookies}
                    onChange={(e) => setAnalyticsCookies(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#ece3d7] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4612f]" />
                </label>
              </div>

              <div className="p-4 rounded-xl bg-[#f6f0e7] border border-[rgba(42,26,18,0.1)] flex items-center justify-between gap-3">
                <div className="space-y-1 pr-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-medium text-[#2a1a12]">Google AdSense Advertising</span>
                    <span className="text-[11px] text-[#d4612f] font-medium">(Google Certified)</span>
                  </div>
                  <p className="text-[#5b4a3f] text-xs">
                    Allows Google and its partners to serve relevant ads.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={advertisingCookies}
                    onChange={(e) => setAdvertisingCookies(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#ece3d7] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4612f]" />
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[rgba(42,26,18,0.1)] gap-3">
              <button
                type="button"
                onClick={onNavigateToPrivacy}
                className="cursor-pointer text-xs font-medium text-[#2a1a12] hover:text-[#d4612f] underline underline-offset-4"
              >
                Full Privacy Policy
              </button>

              <button
                type="button"
                onClick={() => saveConsent(analyticsCookies, advertisingCookies)}
                className="cursor-pointer px-5 py-2.5 studio-btn-ink text-xs"
              >
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
