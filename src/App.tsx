import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ActiveTab, LiveMix, NonstopMix, NewsPost, ArtistInfo, HomepageConfig } from './types';
import { AudioProvider } from './context/AudioContext';
import { VeliaNav } from './components/VeliaNav';
import { VeliaShowcase } from './components/VeliaShowcase';
import { VeliaCtaFooter } from './components/VeliaCtaFooter';
import { HomeSection } from './components/HomeSection';
import { GlobalAudioPlayer } from './components/GlobalAudioPlayer';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLoginModal } from './components/AdminLoginModal';
import { CommentsModal } from './components/CommentsModal';
import { PrivacyPolicySection } from './components/PrivacyPolicySection';
import { TermsConditionsSection } from './components/TermsConditionsSection';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { OFFICIAL_SOCIAL_LINKS, resolveSocialLinks } from './components/SocialIcons';
import { getVisitorId, toggleVisitorLikedId } from './lib/visitor';
import { supabase } from './lib/supabase';

interface LenisInstance {
  scrollTo: (target: number | HTMLElement | string, options?: { offset?: number }) => void;
  raf: (time: number) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    Lenis?: new (options?: {
      duration?: number;
      easing?: (t: number) => number;
      smoothWheel?: boolean;
    }) => LenisInstance;
  }
}

const getInitialRouteInfo = (): { tab: ActiveTab; hasExplicitRoute: boolean } => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '') as ActiveTab;
  const hash = window.location.hash.replace(/^#+/, '') as ActiveTab;
  const validTabs: ActiveTab[] = [
    'home',
    'live-mixes',
    'nonstops',
    'news',
    'about-me',
    'gallery',
    'contact',
    'admin',
    'privacy-policy',
    'terms-conditions',
  ];

  if (validTabs.includes(path) && path !== 'home') {
    return { tab: path, hasExplicitRoute: true };
  }
  if (validTabs.includes(hash)) {
    return { tab: hash, hasExplicitRoute: hash !== 'home' };
  }
  return { tab: 'home', hasExplicitRoute: false };
};

const TAB_TO_SECTION_ID: Partial<Record<ActiveTab, string>> = {
  home: 'hero',
  'live-mixes': 'live-mixes',
  nonstops: 'nonstops',
  news: 'news',
  'about-me': 'about-me',
  gallery: 'gallery',
  contact: 'contact',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => getInitialRouteInfo().tab);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    Boolean(sessionStorage.getItem('dj_emma_admin_token'))
  );
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCookiePreferencesOpen, setIsCookiePreferencesOpen] = useState(false);
  const lenisRef = useRef<LenisInstance | null>(null);

  const [commentsModal, setCommentsModal] = useState<{
    isOpen: boolean;
    targetId: string;
    targetType: 'news' | 'live' | 'nonstop';
    targetTitle: string;
  }>({
    isOpen: false,
    targetId: '',
    targetType: 'news',
    targetTitle: '',
  });

  const handleOpenComments = (
    targetId: string,
    targetType: 'news' | 'live' | 'nonstop',
    targetTitle: string
  ) => {
    setCommentsModal({
      isOpen: true,
      targetId,
      targetType,
      targetTitle,
    });
  };

  // Core Data States (Preserving ALL DJ EMMA PRO real records)
  const [liveMixes, setLiveMixes] = useState<LiveMix[]>([]);
  const [nonstops, setNonstops] = useState<NonstopMix[]>([]);
  const [newsPosts, setNewsPosts] = useState<NewsPost[]>([]);
  const [isLoadingContent, setIsLoadingContent] = useState<boolean>(true);
  const [commentCounts, setCommentCounts] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('dj_emma_comment_counts');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [artist, setArtist] = useState<ArtistInfo>({
    id: 'dj_emma_pro',
    stageName: 'DJ EMMA PRO',
    alias: 'THE WAKANDA BOSS',
    tagline: 'Uganda’s Premier DJ, Mixing Prodigy & Creative Architect',
    bio: 'DJ EMMA PRO is a Ugandan DJ and creative professional from Serere District in the Teso Region of Eastern Uganda, based in Kampala. He is passionate about music entertainment, DJ mixing, graphic design, creative branding and professional DJ drops. Known as THE WAKANDA BOSS, DJ EMMA PRO represents the Ugandan entertainment scene through music, creativity and energetic mixes.',
    origin: 'Serere District, Teso Region, Eastern Uganda',
    baseLocation: 'Kampala, Uganda',
    phone: '+256 788 123 456',
    email: 'supamaya256@gmail.com',
    bookingWhatsapp: '+256788123456',
    avatarUrl: '/assets/aistudio/1000355629_1467eab5.png',
    heroPortraitUrl: '/assets/aistudio/Serious_Young_Man_in_Thrasher_Shirt_717e5736.png',
    socialLinks: OFFICIAL_SOCIAL_LINKS,
    services: [
      {
        id: '1',
        title: 'Live Club & Concert DJ Mixing',
        desc: 'Electrifying crowd-pulling sets spanning Afrobeats, Dancehall, Amapiano & Ugandan hits.',
      },
      {
        id: '2',
        title: 'Custom DJ Drops & Intros',
        desc: 'Signature studio-grade DJ drops, radio jingles, and promotional voiceovers.',
      },
      {
        id: '3',
        title: 'Graphic Design & Creative Branding',
        desc: 'Album artwork, event flyers, social media kits, and 3D metallic logos.',
      },
      {
        id: '4',
        title: 'Mixtape Production & Audio Mastering',
        desc: 'Seamlessly blended party tapes and pristine studio audio mastering.',
      },
    ],
  });

  const [homepage, setHomepage] = useState<HomepageConfig>({
    heroTitle: 'DJ EMMA PRO',
    heroSubtitle: 'Wakanda Boss',
    tagline: 'UGANDAN DJ & CREATIVE PROFESSIONAL',
    featuredMixId: '',
  });

  const isSubPage =
    activeTab === 'admin' ||
    activeTab === 'privacy-policy' ||
    activeTab === 'terms-conditions';

  const scrollToSection = useCallback((sectionId: string) => {
    const lenis = lenisRef.current;
    if (!sectionId || sectionId === 'top' || sectionId === 'hero') {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -70 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Initialize Lenis Smooth Scrolling
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !window.Lenis) return;

    const lenis = new window.Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Fetch data directly from Supabase Cloud with Express API fallback
  const refreshAllData = async () => {
    try {
      const [mixesRes, nonstopsRes, newsRes, artistRes, homeRes] = await Promise.all([
        supabase.from('live_mixes').select('*').order('created_at', { ascending: false }),
        supabase.from('nonstop_mixes').select('*').order('created_at', { ascending: false }),
        supabase.from('news_posts').select('*').order('created_at', { ascending: false }),
        supabase.from('artist_info').select('*').eq('id', 'dj_emma_pro').single(),
        supabase.from('homepage_content').select('*').eq('id', 'current').single(),
      ]);

      if (!mixesRes.error && Array.isArray(mixesRes.data)) {
        setLiveMixes(
          mixesRes.data.map((item: any) => ({
            id: item.id,
            title: item.title,
            description: item.description || '',
            genre: item.genre || 'Afrobeats / Club Mix',
            duration: item.duration || '45:00',
            audioUrl: item.audio_url,
            coverUrl: item.cover_url,
            isPublished: item.is_published,
            playsCount: item.plays_count || 0,
            likesCount: item.likes_count || 0,
            createdAt: item.created_at,
          }))
        );
      } else {
        const fb = await fetch('/api/mixes').catch(() => null);
        if (fb && fb.ok) setLiveMixes(await fb.json());
      }

      if (!nonstopsRes.error && Array.isArray(nonstopsRes.data)) {
        setNonstops(
          nonstopsRes.data.map((item: any) => ({
            id: item.id,
            title: item.title,
            description: item.description || '',
            genre: item.genre || 'Ugandan Nonstop / Party Mix',
            duration: item.duration || '1:15:00',
            audioUrl: item.audio_url,
            coverUrl: item.cover_url,
            tracklist: item.tracklist || [],
            isPublished: item.is_published,
            playsCount: item.plays_count || 0,
            likesCount: item.likes_count || 0,
            createdAt: item.created_at,
          }))
        );
      } else {
        const fb = await fetch('/api/nonstops').catch(() => null);
        if (fb && fb.ok) setNonstops(await fb.json());
      }

      if (!newsRes.error && Array.isArray(newsRes.data)) {
        setNewsPosts(
          newsRes.data.map((item: any) => ({
            id: item.id,
            title: item.title,
            content: item.content,
            imageUrl: item.image_url || '',
            isPublished: item.is_published,
            likesCount: item.likes_count || 0,
            createdAt: item.created_at,
            updatedAt: item.updated_at,
          }))
        );
      } else {
        const fb = await fetch('/api/news').catch(() => null);
        if (fb && fb.ok) setNewsPosts(await fb.json());
      }

      if (!artistRes.error && artistRes.data) {
        setArtist((prev) => ({
          ...prev,
          id: artistRes.data.id,
          stageName: artistRes.data.stage_name || prev.stageName,
          alias: artistRes.data.alias || prev.alias,
          tagline: artistRes.data.tagline || prev.tagline,
          bio: artistRes.data.bio || prev.bio,
          origin: artistRes.data.origin || prev.origin,
          baseLocation: artistRes.data.base_location || prev.baseLocation,
          phone: artistRes.data.phone || prev.phone,
          email: artistRes.data.email || prev.email,
          bookingWhatsapp: artistRes.data.booking_whatsapp || prev.bookingWhatsapp,
          avatarUrl: artistRes.data.avatar_url || prev.avatarUrl,
          heroPortraitUrl: artistRes.data.hero_portrait_url || prev.heroPortraitUrl,
          socialLinks: resolveSocialLinks(artistRes.data.social_links),
          services: artistRes.data.services || prev.services,
        }));
      }

      if (!homeRes.error && homeRes.data) {
        setHomepage((prev) => ({
          ...prev,
          heroTitle: homeRes.data.hero_title || prev.heroTitle,
          heroSubtitle: homeRes.data.hero_subtitle || prev.heroSubtitle,
          tagline: homeRes.data.tagline || prev.tagline,
          featuredMixId: homeRes.data.featured_mix_id || prev.featuredMixId,
        }));
      }

      try {
        const { data: commentsData } = await supabase.from('comments').select('target_id');
        const counts: Record<string, number> = {};
        if (Array.isArray(commentsData)) {
          commentsData.forEach((c: any) => {
            if (c.target_id) counts[c.target_id] = (counts[c.target_id] || 0) + 1;
          });
        }
        const localCountsRaw = localStorage.getItem('dj_emma_comment_counts');
        if (localCountsRaw) {
          try {
            const localCounts = JSON.parse(localCountsRaw);
            Object.assign(counts, { ...localCounts, ...counts });
          } catch {}
        }
        setCommentCounts(counts);
      } catch {}

      try {
        const visitorId = getVisitorId();
        const [postLikesRes, mixLikesRes] = await Promise.all([
          supabase.from('post_likes').select('post_id').eq('visitor_id', visitorId),
          supabase.from('mix_likes').select('mix_id, mix_type').eq('visitor_id', visitorId),
        ]);

        if (Array.isArray(postLikesRes.data)) {
          const ids = postLikesRes.data.map((r: any) => r.post_id);
          localStorage.setItem('dj_emma_liked_news', JSON.stringify(ids));
        }
        if (Array.isArray(mixLikesRes.data)) {
          const liveIds = mixLikesRes.data
            .filter((r: any) => r.mix_type === 'live')
            .map((r: any) => r.mix_id);
          const nonstopIds = mixLikesRes.data
            .filter((r: any) => r.mix_type === 'nonstop')
            .map((r: any) => r.mix_id);
          if (liveIds.length > 0) localStorage.setItem('dj_emma_liked_live', JSON.stringify(liveIds));
          if (nonstopIds.length > 0) {
            localStorage.setItem('dj_emma_liked_nonstops', JSON.stringify(nonstopIds));
          }
        }
      } catch {}
    } catch (err) {
      console.warn('Supabase data loading warning:', err);
    } finally {
      setIsLoadingContent(false);
    }
  };

  useEffect(() => {
    refreshAllData();

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.email === 'supamaya256@gmail.com') {
        setIsAdminAuthenticated(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user?.email === 'supamaya256@gmail.com') {
        setIsAdminAuthenticated(true);
      }
    });

    const handlePlayRecorded = (event: Event) => {
      const customEvent = event as CustomEvent<{
        id: string;
        type: 'live' | 'nonstop';
        playsCount: number;
      }>;
      const detail = customEvent.detail;
      if (!detail || typeof detail.playsCount !== 'number') return;

      if (detail.type === 'live') {
        setLiveMixes((prev) =>
          prev.map((m) => (m.id === detail.id ? { ...m, playsCount: detail.playsCount } : m))
        );
      } else {
        setNonstops((prev) =>
          prev.map((n) => (n.id === detail.id ? { ...n, playsCount: detail.playsCount } : n))
        );
      }
    };
    window.addEventListener('dj-emma-play-recorded', handlePlayRecorded);

    const realtimeChannel = supabase
      .channel('dj-emma-public-feed')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'news_posts' }, () => {
        refreshAllData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'live_mixes' }, () => {
        refreshAllData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'nonstop_mixes' }, () => {
        refreshAllData();
      })
      .subscribe();

    const handleVisibilityRefresh = () => {
      if (document.visibilityState === 'visible') {
        refreshAllData();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityRefresh);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener('dj-emma-play-recorded', handlePlayRecorded);
      document.removeEventListener('visibilitychange', handleVisibilityRefresh);
      supabase.removeChannel(realtimeChannel);
    };
  }, []);

  // Sync URL popstate/hashchange & deep-link section scroll
  useEffect(() => {
    const initial = getInitialRouteInfo();
    if (initial.hasExplicitRoute && TAB_TO_SECTION_ID[initial.tab]) {
      window.setTimeout(() => {
        scrollToSection(TAB_TO_SECTION_ID[initial.tab]!);
      }, 450);
    }

    const handleUrlChange = () => {
      const route = getInitialRouteInfo();
      setActiveTab(route.tab);
      const secId = TAB_TO_SECTION_ID[route.tab];
      if (secId) {
        window.setTimeout(() => scrollToSection(secId), 120);
      }
    };
    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);
    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, [scrollToSection]);

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      window.history.pushState(null, '', '/');
      scrollToSection('top');
    } else {
      window.history.pushState(null, '', `/${tab}`);
      const secId = TAB_TO_SECTION_ID[tab];
      if (secId) {
        window.setTimeout(() => scrollToSection(secId), 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleLoginSuccess = (token: string) => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem('dj_emma_admin_token', token);
    handleTabChange('admin');
  };

  const handleLogout = async () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('dj_emma_admin_token');
    sessionStorage.removeItem('dj_emma_supabase_token');
    await supabase.auth.signOut().catch(() => {});
    handleTabChange('home');
  };

  const handleLikeMix = async (id: string, type: 'live' | 'nonstop') => {
    try {
      const visitorId = getVisitorId();
      const { data, error } = await supabase.rpc('toggle_mix_like', {
        p_mix_id: id,
        p_mix_type: type,
        p_visitor_id: visitorId,
      });

      if (!error && data && typeof data.liked === 'boolean') {
        const storageKey = type === 'live' ? 'dj_emma_liked_live' : 'dj_emma_liked_nonstops';
        toggleVisitorLikedId(storageKey, id, data.liked);

        if (type === 'live') {
          setLiveMixes((prev) =>
            prev.map((m) => (m.id === id ? { ...m, likesCount: Number(data.likes_count) } : m))
          );
        } else {
          setNonstops((prev) =>
            prev.map((n) => (n.id === id ? { ...n, likesCount: Number(data.likes_count) } : n))
          );
        }
        return;
      }

      const endpoint = type === 'live' ? `/api/mixes/${id}/like` : `/api/nonstops/${id}/like`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId }),
      }).catch(() => null);

      if (res && res.ok) {
        const resData = await res.json();
        if (resData.success) {
          toggleVisitorLikedId(
            type === 'live' ? 'dj_emma_liked_live' : 'dj_emma_liked_nonstops',
            id,
            resData.liked
          );
          if (type === 'live') {
            setLiveMixes((prev) =>
              prev.map((m) => (m.id === id ? { ...m, likesCount: resData.likesCount } : m))
            );
          } else {
            setNonstops((prev) =>
              prev.map((n) => (n.id === id ? { ...n, likesCount: resData.likesCount } : n))
            );
          }
        }
      }
    } catch (err) {
      console.warn('Like mix error:', err);
    }
  };

  const handleLikeNews = async (id: string) => {
    try {
      const visitorId = getVisitorId();
      const { data, error } = await supabase.rpc('toggle_post_like', {
        p_post_id: id,
        p_visitor_id: visitorId,
      });

      if (!error && data && typeof data.liked === 'boolean') {
        toggleVisitorLikedId('dj_emma_liked_news', id, data.liked);
        setNewsPosts((prev) =>
          prev.map((p) => (p.id === id ? { ...p, likesCount: Number(data.likes_count) } : p))
        );
        return;
      }

      const res = await fetch(`/api/news/${id}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId }),
      }).catch(() => null);

      if (res && res.ok) {
        const resData = await res.json();
        if (resData.success) {
          toggleVisitorLikedId('dj_emma_liked_news', id, resData.liked);
          setNewsPosts((prev) =>
            prev.map((p) => (p.id === id ? { ...p, likesCount: resData.likesCount } : p))
          );
        }
      }
    } catch (err) {
      console.warn('Like news error:', err);
    }
  };

  const handleCommentAdded = (targetId: string, count: number) => {
    setCommentCounts((prev) => {
      const next = { ...prev, [targetId]: count };
      try {
        localStorage.setItem('dj_emma_comment_counts', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const openAdminAction = () => {
    if (isAdminAuthenticated) {
      handleTabChange('admin');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <AudioProvider>
      <div className="min-h-screen bg-[#f6f0e7] text-[#2a1a12] selection:bg-[#f2c94c]/40 selection:text-[#2a1a12]">
        {/* Fixed Velia Frosted Pill & Emblem Navigation */}
        <VeliaNav
          isAdmin={isAdminAuthenticated}
          isSubPage={isSubPage}
          onJumpToSection={scrollToSection}
          onTabChange={handleTabChange}
          onOpenAdmin={openAdminAction}
        />

        {/* Sub-page Switch */}
        {activeTab === 'privacy-policy' && (
          <main className="w-full min-h-screen bg-[#f6f0e7]">
            <PrivacyPolicySection onBackToHome={() => handleTabChange('home')} />
          </main>
        )}

        {activeTab === 'terms-conditions' && (
          <main className="w-full min-h-screen bg-[#f6f0e7]">
            <TermsConditionsSection onBackToHome={() => handleTabChange('home')} />
          </main>
        )}

        {activeTab === 'admin' && (
          <main className="admin-surface min-h-screen w-full pt-28 pb-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              {isAdminAuthenticated ? (
                <AdminDashboard
                  liveMixes={liveMixes}
                  nonstops={nonstops}
                  newsPosts={newsPosts}
                  artist={artist}
                  homepage={homepage}
                  onRefreshData={refreshAllData}
                  onNavigateHome={() => handleTabChange('home')}
                  onLogout={handleLogout}
                />
              ) : (
                <div className="max-w-md mx-auto my-20 p-8 royal-glass-card rounded-2xl text-center space-y-4">
                  <h2 className="text-xl font-medium text-white">Admin Access Required</h2>
                  <p className="text-xs text-[#ece3d7]/80">
                    Please unlock the admin dashboard with your private DJ PIN or Supabase
                    administrator account.
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsLoginModalOpen(true)}
                      className="cursor-pointer px-6 py-3 gold-btn rounded-full text-xs"
                    >
                      Enter Admin PIN
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTabChange('home')}
                      className="cursor-pointer px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium"
                    >
                      Back to site
                    </button>
                  </div>
                </div>
              )}
            </div>
          </main>
        )}

        {!isSubPage && (
          <main className="w-full">
            {/* Velia Sections 1–3: Hero, Bento Showcase & Massive Portrait Production Stage */}
            <VeliaShowcase
              artist={artist}
              homepage={homepage}
              liveMixes={liveMixes}
              nonstops={nonstops}
              newsPosts={newsPosts}
              onJumpToSection={scrollToSection}
            />

            {/* Full DJ EMMA PRO Platform Feed: News, Live Mixes, Nonstops, Catalog, AdSense, Gallery, About & Services, Contact */}
            <HomeSection
              liveMixes={liveMixes}
              nonstops={nonstops}
              newsPosts={newsPosts}
              artist={artist}
              isAdmin={isAdminAuthenticated}
              onNavigate={handleTabChange}
              onLikeMix={handleLikeMix}
              onLikeNews={handleLikeNews}
              onOpenComments={handleOpenComments}
              commentCounts={commentCounts}
              isLoadingContent={isLoadingContent}
            />

            {/* Velia Section 4: CTA Banner & Editorial Footer */}
            <VeliaCtaFooter
              artist={artist}
              isAdmin={isAdminAuthenticated}
              onJumpToSection={scrollToSection}
              onTabChange={handleTabChange}
              onOpenAdmin={openAdminAction}
              onOpenCookiePreferences={() => setIsCookiePreferencesOpen(true)}
            />
          </main>
        )}

        {/* Global Persistent Audio Player */}
        <GlobalAudioPlayer />

        {/* Admin Login Modal */}
        <div className="admin-surface">
          <AdminLoginModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        </div>

        {/* Public Visitor Comments Modal */}
        <CommentsModal
          isOpen={commentsModal.isOpen}
          onClose={() => setCommentsModal((prev) => ({ ...prev, isOpen: false }))}
          targetId={commentsModal.targetId}
          targetType={commentsModal.targetType}
          targetTitle={commentsModal.targetTitle}
          onCommentAdded={handleCommentAdded}
        />

        {/* Cookie Consent Banner */}
        <CookieConsentBanner
          onNavigateToPrivacy={() => handleTabChange('privacy-policy')}
          isOpenPreferences={isCookiePreferencesOpen}
          onClosePreferences={() => setIsCookiePreferencesOpen(false)}
        />
      </div>
    </AudioProvider>
  );
}
