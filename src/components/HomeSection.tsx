import React, { useState } from 'react';
import {
  Radio,
  Music,
  Disc3,
  Heart,
  Newspaper,
  Share2,
  Calendar,
  MessageSquare,
  Image as ImageIcon,
  X,
  ArrowRight,
  Zap,
  Play,
  Pause,
  Download,
  Search,
} from 'lucide-react';
import { LiveMix, NonstopMix, NewsPost, ArtistInfo, ActiveTab } from '../types';
import { isItemLikedByVisitor } from '../lib/visitor';
import { AdSenseBannerSlot } from './AdSenseBannerSlot';
import { ScrollReveal } from './ScrollReveal';
import { MixCardRainflow } from './MixCardRainflow';
import { GallerySection } from './GallerySection';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { useAudio } from '../context/AudioContext';

interface HomeSectionProps {
  liveMixes: LiveMix[];
  nonstops: NonstopMix[];
  newsPosts: NewsPost[];
  artist: ArtistInfo;
  isAdmin: boolean;
  onNavigate: (tab: ActiveTab) => void;
  onLikeMix: (id: string, type: 'live' | 'nonstop') => void;
  onLikeNews: (id: string) => void;
  onOpenComments?: (id: string, type: 'news' | 'live' | 'nonstop', title: string) => void;
  commentCounts?: Record<string, number>;
  isLoadingContent?: boolean;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  liveMixes,
  nonstops,
  newsPosts = [],
  artist,
  isAdmin,
  onNavigate,
  onLikeMix,
  onLikeNews,
  onOpenComments,
  commentCounts = {},
  isLoadingContent = false,
}) => {
  const { currentTrack, isPlaying, playTrack, togglePlay } = useAudio();
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsPost | null>(null);
  const [liveSearch, setLiveSearch] = useState('');
  const [liveGenre, setLiveGenre] = useState('ALL');
  const [nonstopSearch, setNonstopSearch] = useState('');

  const publishedNews = newsPosts.filter((p) => p.isPublished);
  const publishedLive = liveMixes.filter((m) => m.isPublished);
  const publishedNonstops = nonstops.filter((n) => n.isPublished);

  const liveGenres = ['ALL', ...Array.from(new Set(publishedLive.map((m) => m.genre || 'Afrobeats')))];
  const filteredLive = publishedLive.filter((mix) => {
    const q = liveSearch.toLowerCase();
    const matchesSearch =
      mix.title.toLowerCase().includes(q) ||
      mix.description.toLowerCase().includes(q) ||
      mix.genre.toLowerCase().includes(q);
    const matchesGenre = liveGenre === 'ALL' || mix.genre === liveGenre;
    return matchesSearch && matchesGenre;
  });

  const filteredNonstops = publishedNonstops.filter((item) => {
    const q = nonstopSearch.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.genre.toLowerCase().includes(q)
    );
  });

  const latestMixtapes = [
    ...publishedLive.map((m) => ({ ...m, releaseKind: 'live' as const })),
    ...publishedNonstops.map((n) => ({ ...n, releaseKind: 'nonstop' as const })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleShareNews = (post: NewsPost) => {
    const url = window.location.origin + '?news=' + post.id;
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.content.slice(0, 100),
        url,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url);
      setCopiedPostId(post.id);
      window.setTimeout(() => setCopiedPostId(null), 2400);
    }
  };

  const formatDate = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return 'Recent';
    }
  };

  return (
    <div className="w-full bg-[#f6f0e7] text-[#2a1a12]">
      {/* ==================================================================== */}
      {/* 01 / OFFICIAL LATEST NEWS & UPDATES (#news)                          */}
      {/* ==================================================================== */}
      <section
        id="news"
        className="w-full py-16 sm:py-20 border-t border-[rgba(42,26,18,0.08)] bg-[#f6f0e7]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(42,26,18,0.1)] pb-5">
              <div className="space-y-1.5">
                <span className="velia-chip">Latest dispatches · DJ EMMA PRO</span>
                <h2 className="text-3xl sm:text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-[#2a1a12]">
                  Official News &amp; Updates
                </h2>
              </div>

              <span className="text-xs font-medium text-[#5b4a3f] tabular-nums">
                {publishedNews.length} Published Dispatches
              </span>
            </div>
          </ScrollReveal>

          {/* Breaking News Marquee Ticker */}
          {publishedNews.length > 0 && (
            <div
              className="news-ticker-wrapper relative rounded-full bg-[#faf5ee] border border-[rgba(42,26,18,0.12)] overflow-hidden flex items-center"
              aria-label="Latest news ticker"
            >
              <div className="relative z-10 px-4 py-2.5 bg-[#3b2116] text-[#f2c94c] font-medium text-xs flex items-center gap-1.5 shrink-0">
                <Zap className="w-3.5 h-3.5" />
                <span>Latest News</span>
              </div>

              <div className="flex-1 overflow-hidden py-2">
                <div className="news-ticker-track">
                  {[...publishedNews, ...publishedNews].map((item, idx) => (
                    <button
                      key={`${item.id}-${idx}`}
                      type="button"
                      onClick={() => setSelectedArticle(item)}
                      className="cursor-pointer inline-flex items-center gap-2.5 px-5 text-xs sm:text-sm text-[#2a1a12] hover:text-[#d4612f] transition whitespace-nowrap"
                    >
                      <span className="text-[11px] font-medium text-[#d4612f]">
                        {formatDate(item.createdAt)}
                      </span>
                      <span className="font-medium">{item.title}</span>
                      <span className="text-[#5b4a3f] max-w-xs truncate hidden sm:inline">
                        — {item.content}
                      </span>
                      <span className="text-[#2a1a12]/30 pl-2" aria-hidden="true">·</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isLoadingContent && publishedNews.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((sk) => (
                <div
                  key={sk}
                  className="h-80 rounded-[24px] bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] animate-pulse"
                />
              ))}
            </div>
          ) : publishedNews.length === 0 ? (
            <div className="studio-surface p-12 text-center space-y-2">
              <Newspaper className="w-10 h-10 text-[#d4612f] mx-auto" />
              <h3 className="text-base font-medium text-[#2a1a12]">
                No News Updates Published Yet
              </h3>
              <p className="text-xs text-[#5b4a3f] max-w-md mx-auto">
                New announcements from DJ EMMA PRO will appear here automatically once published.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedNews.map((post) => {
                const isLiked = isItemLikedByVisitor('dj_emma_liked_news', post.id);
                return (
                  <article
                    key={post.id}
                    className="group studio-surface hover:border-[#3b2116] transition-all hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div
                        onClick={() => setSelectedArticle(post)}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#ece3d7] cursor-pointer"
                      >
                        {post.imageUrl ? (
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover img-smooth-zoom"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#ece3d7] flex items-center justify-center">
                            <ImageIcon className="w-10 h-10 text-[#5b4a3f]" />
                          </div>
                        )}
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex items-center gap-2 text-xs text-[#5b4a3f]">
                          <Calendar className="w-3.5 h-3.5 text-[#d4612f]" />
                          <span>{formatDate(post.createdAt)}</span>
                          <span aria-hidden="true">·</span>
                          <span>THE WAKANDA BOSS</span>
                        </div>

                        <h3
                          onClick={() => setSelectedArticle(post)}
                          className="font-medium text-lg text-[#2a1a12] group-hover:text-[#d4612f] transition-colors leading-snug cursor-pointer tracking-tight"
                        >
                          {post.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#5b4a3f] leading-relaxed line-clamp-3">
                          {post.content}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-[rgba(42,26,18,0.08)] flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(post)}
                        className="cursor-pointer inline-flex items-center gap-1.5 font-medium text-[#2a1a12] hover:text-[#d4612f] transition"
                      >
                        <span>Read more</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-3 text-[#5b4a3f]">
                        <button
                          type="button"
                          onClick={() => onLikeNews(post.id)}
                          className={`cursor-pointer flex items-center gap-1 transition ${
                            isLiked ? 'text-[#d4612f] font-semibold' : 'hover:text-[#d4612f]'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#d4612f]' : ''}`} />
                          <span className="tabular-nums">{post.likesCount}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenComments?.(post.id, 'news', post.title)}
                          className="cursor-pointer flex items-center gap-1 hover:text-[#d4612f] transition"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span className="tabular-nums">{commentCounts[post.id] || 0}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleShareNews(post)}
                          className="cursor-pointer hover:text-[#d4612f] transition"
                        >
                          {copiedPostId === post.id ? (
                            <span className="text-[#d4612f] text-[11px] font-semibold">Copied</span>
                          ) : (
                            <Share2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 02 / LIVE MIXES & RECORDED CLUB SESSIONS (#live-mixes)               */}
      {/* ==================================================================== */}
      <section
        id="live-mixes"
        className="w-full py-16 sm:py-20 border-t border-[rgba(42,26,18,0.08)] bg-[#ece3d7]/45"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[rgba(42,26,18,0.1)] pb-5">
              <div className="space-y-1.5">
                <span className="velia-chip">Recorded club &amp; concert sets</span>
                <h2 className="text-3xl sm:text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-[#2a1a12]">
                  Live Mixes
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="cursor-pointer px-4 py-2 studio-btn-ink text-xs"
                  >
                    + Upload Mix
                  </button>
                )}
                <span className="text-xs font-medium text-[#5b4a3f] tabular-nums">
                  {publishedLive.length} Live Sessions
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Filter & Search Bar */}
          {publishedLive.length > 0 && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {liveGenres.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setLiveGenre(g)}
                    className={`cursor-pointer px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition ${
                      liveGenre === g
                        ? 'bg-[#3b2116] text-[#f6ede2]'
                        : 'bg-[#faf5ee] text-[#2a1a12] border border-[rgba(42,26,18,0.12)] hover:border-[#d4612f]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <div className="relative sm:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5b4a3f]" />
                <input
                  type="text"
                  placeholder="Search live mixes..."
                  value={liveSearch}
                  onChange={(e) => setLiveSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#faf5ee] border border-[rgba(42,26,18,0.14)] text-xs text-[#2a1a12] placeholder-[#8a7a6e] focus:outline-none focus:border-[#d4612f]"
                />
              </div>
            </div>
          )}

          {isLoadingContent && publishedLive.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((sk) => (
                <div
                  key={sk}
                  className="h-80 rounded-[24px] bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] animate-pulse"
                />
              ))}
            </div>
          ) : filteredLive.length === 0 ? (
            <div className="studio-surface p-12 text-center space-y-2">
              <Radio className="w-10 h-10 text-[#d4612f] mx-auto" />
              <h3 className="text-base font-medium text-[#2a1a12]">
                {publishedLive.length === 0
                  ? 'No Live Mixes Published Yet'
                  : 'No Live Mixes Match Filter'}
              </h3>
              <p className="text-xs text-[#5b4a3f] max-w-md mx-auto">
                Real live club sets by DJ EMMA PRO will appear here immediately after uploading.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLive.map((mix) => (
                <MixCardRainflow
                  key={mix.id}
                  mix={mix}
                  trackType="live"
                  onLike={(id) => onLikeMix(id, 'live')}
                  onOpenComments={onOpenComments}
                  commentCount={commentCounts[mix.id] || 0}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 03 / NONSTOP MIXES & LATEST MIXTAPES VAULT (#nonstops)               */}
      {/* ==================================================================== */}
      <section
        id="nonstops"
        className="w-full py-16 sm:py-20 border-t border-[rgba(42,26,18,0.08)] bg-[#f6f0e7]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-8">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[rgba(42,26,18,0.1)] pb-5">
                <div className="space-y-1.5">
                  <span className="velia-chip">Marathon party tapes</span>
                  <h2 className="text-3xl sm:text-5xl font-normal leading-[1.02] tracking-[-0.035em] text-[#2a1a12]">
                    Nonstop Mixes
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5b4a3f] max-w-xl">
                    Continuous marathon party sessions with seamless transitions.
                  </p>
                </div>

                {publishedNonstops.length > 0 && (
                  <div className="relative sm:w-72">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5b4a3f]" />
                    <input
                      type="text"
                      placeholder="Search nonstop mixes..."
                      value={nonstopSearch}
                      onChange={(e) => setNonstopSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#faf5ee] border border-[rgba(42,26,18,0.14)] text-xs text-[#2a1a12] placeholder-[#8a7a6e] focus:outline-none focus:border-[#d4612f]"
                    />
                  </div>
                )}
              </div>
            </ScrollReveal>

            {isLoadingContent && publishedNonstops.length === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[0, 1, 2].map((sk) => (
                  <div
                    key={sk}
                    className="h-80 rounded-[24px] bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] animate-pulse"
                  />
                ))}
              </div>
            ) : filteredNonstops.length === 0 ? (
              <div className="studio-surface p-12 text-center space-y-2">
                <Music className="w-10 h-10 text-[#d4612f] mx-auto" />
                <h3 className="text-base font-medium text-[#2a1a12]">
                  No Nonstop Mixes Published Yet
                </h3>
                <p className="text-xs text-[#5b4a3f] max-w-md mx-auto">
                  Continuous marathon party sessions by DJ EMMA PRO will appear here immediately after uploading.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNonstops.map((nonstop) => (
                  <MixCardRainflow
                    key={nonstop.id}
                    mix={nonstop}
                    trackType="nonstop"
                    onLike={(id) => onLikeMix(id, 'nonstop')}
                    onOpenComments={onOpenComments}
                    commentCount={commentCounts[nonstop.id] || 0}
                    showTracklist={true}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Complete Release Index Table */}
          {latestMixtapes.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[rgba(42,26,18,0.1)] pb-4">
                <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.03em] text-[#2a1a12]">
                  Latest Mixtapes Catalog
                </h3>
                <span className="text-xs font-medium text-[#5b4a3f] tabular-nums">
                  {latestMixtapes.length} Published Releases
                </span>
              </div>

              <div className="divide-y divide-[rgba(42,26,18,0.08)] rounded-[24px] bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] overflow-hidden">
                {latestMixtapes.map((item, idx) => {
                  const isItemPlaying = currentTrack?.id === item.id && isPlaying;
                  return (
                    <div
                      key={`${item.releaseKind}-${item.id}`}
                      className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#ece3d7]/50 transition-colors"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="tabular-nums text-xs text-[#d4612f] font-semibold w-6 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <div className="w-12 h-12 rounded-xl shrink-0 overflow-hidden bg-[#ece3d7] border border-[rgba(42,26,18,0.1)]">
                          {item.coverUrl ? (
                            <img
                              src={item.coverUrl}
                              alt={item.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Disc3 className="w-5 h-5 text-[#d4612f]" />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h4 className="font-medium text-sm sm:text-base text-[#2a1a12] truncate tracking-tight">
                            {item.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5b4a3f]">
                            <span className="text-[#d4612f] font-medium">
                              {item.releaseKind === 'live' ? 'Live Mix' : 'Nonstop Mix'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.genre}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.duration}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.playsCount} plays</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => {
                            if (currentTrack?.id === item.id) {
                              togglePlay();
                            } else {
                              playTrack(item, item.releaseKind);
                            }
                          }}
                          className={`cursor-pointer px-4 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 transition ${
                            isItemPlaying
                              ? 'bg-[#f2c94c] text-[#2a1a12]'
                              : 'bg-[#3b2116] hover:bg-[#d4612f] text-[#f6ede2]'
                          }`}
                        >
                          {isItemPlaying ? (
                            <>
                              <Pause className="w-3.5 h-3.5 fill-current" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current text-[#f2c94c]" />
                              <span>Play</span>
                            </>
                          )}
                        </button>

                        {item.audioUrl && (
                          <a
                            href={`/.netlify/functions/download-audio?url=${encodeURIComponent(item.audioUrl)}&title=${encodeURIComponent(item.title)}`}
                            download={`${item.title.replace(/[^a-zA-Z0-9._-]/g, '_')}.mp3`}
                            className="px-4 py-2 studio-btn-outline text-xs flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Google AdSense Slot */}
      <AdSenseBannerSlot slotName="DJ EMMA PRO · Official Network" />

      {/* ==================================================================== */}
      {/* 04 / OFFICIAL PHOTOGRAPHS, ARTWORK & RELEASE GALLERY (#gallery)      */}
      {/* ==================================================================== */}
      <div className="w-full border-t border-[rgba(42,26,18,0.08)] bg-[#f6f0e7]">
        <GallerySection
          liveMixes={liveMixes}
          nonstops={nonstops}
          newsPosts={newsPosts}
        />
      </div>

      {/* ==================================================================== */}
      {/* 05 / ARTIST BIOGRAPHY, CREATIVE SERVICES & BOOKINGS (#about-me)      */}
      {/* ==================================================================== */}
      <section
        id="about-me"
        className="w-full border-t border-[rgba(42,26,18,0.08)] bg-[#ece3d7]/45"
      >
        <AboutSection
          artist={artist}
          isAdmin={isAdmin}
          onOpenEditArtist={() => onNavigate('admin')}
        />
      </section>

      {/* ==================================================================== */}
      {/* 06 / DIRECT CONTACT & BOOKING INQUIRY (#contact)                     */}
      {/* ==================================================================== */}
      <section
        id="contact"
        className="w-full border-t border-[rgba(42,26,18,0.08)] bg-[#f6f0e7]"
      >
        <ContactSection artist={artist} />
      </section>

      {/* Article Read More Modal */}
      {selectedArticle && (
        <div
          onClick={() => setSelectedArticle(null)}
          className="fixed inset-0 z-50 bg-[#2a1a12]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-[28px] bg-[#faf5ee] text-[#2a1a12] border border-[rgba(42,26,18,0.16)] shadow-2xl overflow-hidden my-8"
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article modal"
              className="cursor-pointer absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#3b2116] hover:bg-[#d4612f] text-white flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>

            {selectedArticle.imageUrl && (
              <div className="w-full max-h-[400px] bg-[#ece3d7] overflow-hidden">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#5b4a3f]">
                <Calendar className="w-4 h-4 text-[#d4612f]" />
                <span>{formatDate(selectedArticle.createdAt)}</span>
                <span aria-hidden="true">·</span>
                <span>DJ EMMA PRO · THE WAKANDA BOSS</span>
              </div>

              <h3 className="font-medium text-2xl sm:text-3xl text-[#2a1a12] tracking-tight">
                {selectedArticle.title}
              </h3>

              <p className="text-sm sm:text-base text-[#5b4a3f] leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </p>

              <div className="pt-4 border-t border-[rgba(42,26,18,0.1)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onLikeNews(selectedArticle.id)}
                    className="cursor-pointer flex items-center gap-1.5 px-4 py-2 studio-btn-ink text-xs"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>Like ({selectedArticle.likesCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedArticle;
                      setSelectedArticle(null);
                      onOpenComments?.(target.id, 'news', target.title);
                    }}
                    className="cursor-pointer flex items-center gap-1.5 px-4 py-2 studio-btn-outline text-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Comments ({commentCounts[selectedArticle.id] || 0})</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="cursor-pointer px-4 py-2 studio-btn-outline text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
