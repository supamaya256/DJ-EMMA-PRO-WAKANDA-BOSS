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
          className="fixed bottom-4 inset-x-4 max-w-5xl mx-auto z-40 p-4 sm:p-5 rounded-xl bg-[#ffffff]/95 backdrop-blur-xl border border-[rgba(16,41,26,0.2)] text-[#10291a] shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-left">
              <div className="w-9 h-9 rounded-lg bg-[#10291a] text-[#c6f35c] flex items-center justify-center shrink-0 mt-0.5">
                <Cookie className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold tracking-wide text-[#10291a] uppercase">
                    Cookie &amp; Advertising Notice
                  </span>
                  <span className="moss-chip">Google AdSense Ready</span>
                </div>
                <p className="text-xs text-[#4a5a4f] leading-relaxed max-w-3xl">
                  We and verified advertising partners (including{' '}
                  <strong className="text-[#10291a]">Google AdSense</strong>) use cookies and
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
                className="cursor-pointer px-3 py-1.5 text-xs text-[#10291a] hover:text-[#4f8a12] transition underline underline-offset-4 font-semibold"
              >
                Learn More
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
                className="cursor-pointer px-3.5 py-2 rounded-md bg-[#e7ebe8] hover:bg-[#dfe3e0] text-[#10291a] font-mono text-xs font-medium uppercase tracking-wider transition"
              >
                Decline Non-Essential
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="cursor-pointer px-5 py-2 studio-btn-ink text-xs"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* 2. Granular Cookie Preferences Modal */}
      {showPreferences && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#10291a]/75 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#ffffff] p-6 sm:p-8 text-[#10291a] shadow-2xl border border-[rgba(16,41,26,0.2)] space-y-5 max-h-[90vh] overflow-y-auto scrollbar-none">
            <button
              type="button"
              onClick={() => {
                setShowPreferences(false);
                onClosePreferences?.();
              }}
              aria-label="Close cookie preferences"
              className="cursor-pointer absolute top-4 right-4 w-8 h-8 rounded-full bg-[#e7ebe8] hover:bg-[#c6f35c] text-[#10291a] flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#10291a] text-[#c6f35c] flex items-center justify-center shrink-0">
                <Settings2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#10291a]">
                  Cookie &amp; Advertising Preferences
                </h3>
                <p className="text-xs text-[#6a7a6f]">
                  Manage how DJ EMMA PRO and third-party vendors process data.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-xs">
              {/* Category 1 */}
              <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#10291a] uppercase">
                      Essential Platform Cookies
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#10291a] text-[#c6f35c] uppercase">
                      ALWAYS ACTIVE
                    </span>
                  </div>
                  <p className="text-[#4a5a4f] text-xs">
                    Required for core website security, audio playback continuity, and administrator
                    sessions. Cannot be disabled.
                  </p>
                </div>
              </div>

              {/* Category 2 */}
              <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] flex items-center justify-between gap-3">
                <div className="space-y-1 pr-2">
                  <span className="font-semibold text-[#10291a] uppercase">
                    Analytics &amp; Stream Counting
                  </span>
                  <p className="text-[#4a5a4f] text-xs">
                    Measures popular DJ mixes and overall listener counts to improve future
                    mixtapes.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={analyticsCookies}
                    onChange={(e) => setAnalyticsCookies(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#dfe3e0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4f8a12]" />
                </label>
              </div>

              {/* Category 3 */}
              <div className="p-4 rounded-xl bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] flex items-center justify-between gap-3">
                <div className="space-y-1 pr-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-[#10291a] uppercase">
                      Google AdSense Advertising
                    </span>
                    <span className="text-[10px] text-[#4f8a12] font-mono font-bold">
                      (Google Certified)
                    </span>
                  </div>
                  <p className="text-[#4a5a4f] text-xs">
                    Allows Google and its partners to serve relevant ads. When disabled, you will
                    still see ads, but they will be non-personalized.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={advertisingCookies}
                    onChange={(e) => setAdvertisingCookies(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#dfe3e0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4f8a12]" />
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[rgba(16,41,26,0.12)] gap-3">
              <button
                type="button"
                onClick={onNavigateToPrivacy}
                className="cursor-pointer text-xs font-mono uppercase tracking-wider text-[#10291a] hover:text-[#4f8a12] underline underline-offset-4"
              >
                Full Privacy Policy
              </button>

              <button
                type="button"
                onClick={() => saveConsent(analyticsCookies, advertisingCookies)}
                className="cursor-pointer px-5 py-2.5 studio-btn-ink text-xs"
              >
                Save My Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
