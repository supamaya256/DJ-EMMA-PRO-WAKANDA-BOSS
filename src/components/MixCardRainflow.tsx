import React, { useState } from 'react';
import {
  Play,
  Pause,
  Download,
  Heart,
  MessageSquare,
  Share2,
  Check,
  Disc3,
  ListMusic,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { LiveMix, NonstopMix } from '../types';
import { useAudio } from '../context/AudioContext';
import { isItemLikedByVisitor } from '../lib/visitor';

type MixItem = LiveMix | NonstopMix;

interface MixCardRainflowProps {
  mix: MixItem;
  trackType: 'live' | 'nonstop';
  onLike: (id: string) => void;
  onOpenComments?: (id: string, type: 'live' | 'nonstop', title: string) => void;
  commentCount?: number;
  showTracklist?: boolean;
}

export const MixCardRainflow: React.FC<MixCardRainflowProps> = ({
  mix,
  trackType,
  onLike,
  onOpenComments,
  commentCount = 0,
  showTracklist = false,
}) => {
  const { currentTrack, isPlaying, currentTime, duration, playTrack, togglePlay } = useAudio();
  const [copied, setCopied] = useState(false);
  const [imgBroken, setImgBroken] = useState(false);
  const [isTracklistOpen, setIsTracklistOpen] = useState(false);

  const isCurrent = currentTrack?.id === mix.id;
  const isThisPlaying = isCurrent && isPlaying;
  const likedStorageKey = trackType === 'live' ? 'dj_emma_liked_live' : 'dj_emma_liked_nonstops';
  const isLiked = isItemLikedByVisitor(likedStorageKey, mix.id);

  const tracklist =
    showTracklist && 'tracklist' in mix && Array.isArray(mix.tracklist) ? mix.tracklist : [];

  const progressPct =
    isCurrent && duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handlePlayToggle = () => {
    if (isCurrent) {
      togglePlay();
    } else {
      playTrack(mix, trackType);
    }
  };

  const handleShare = () => {
    const param = trackType === 'live' ? '?mix=' : '?nonstop=';
    const url = window.location.origin + param + mix.id;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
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
    <article
      className={`group flex flex-col bg-[#ffffff] rounded-xl border transition-colors duration-300 overflow-hidden ${
        isThisPlaying
          ? 'border-[#4f8a12] shadow-md'
          : 'border-[rgba(16,41,26,0.12)] hover:border-[#10291a]'
      }`}
    >
      {/* Artwork Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#dfe3e0]">
        {imgBroken || !mix.coverUrl ? (
          <div className="w-full h-full bg-[#e7ebe8] flex flex-col items-center justify-center p-4 text-center">
            <Disc3 className="w-10 h-10 text-[#4f8a12] mb-2" />
            <span className="font-semibold text-sm uppercase tracking-wide text-[#10291a] line-clamp-2">
              {mix.title}
            </span>
          </div>
        ) : (
          <img
            src={mix.coverUrl}
            alt={mix.title}
            referrerPolicy="no-referrer"
            onError={() => setImgBroken(true)}
            className="w-full h-full object-cover img-smooth-zoom"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#10291a]/75 via-transparent to-transparent opacity-85 pointer-events-none" />

        {/* Duration Readout */}
        <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded text-[11px] font-mono tabular-nums font-medium bg-[#10291a] text-[#c6f35c]">
          {mix.duration}
        </span>

        {/* Active Play Trigger */}
        <button
          type="button"
          onClick={handlePlayToggle}
          aria-label={isThisPlaying ? `Pause ${mix.title}` : `Play ${mix.title}`}
          className={`cursor-pointer absolute bottom-3 left-3 px-4 py-2 rounded-md flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
            isThisPlaying
              ? 'bg-[#c6f35c] text-[#10291a]'
              : 'bg-[#10291a] hover:bg-[#c6f35c] text-white hover:text-[#10291a]'
          }`}
        >
          {isThisPlaying ? (
            <>
              <div className="flex items-end gap-0.5 h-3">
                <span className="w-0.5 h-3 bg-[#10291a] eq-bar-1" />
                <span className="w-0.5 h-3 bg-[#10291a] eq-bar-2" />
                <span className="w-0.5 h-3 bg-[#10291a] eq-bar-3" />
              </div>
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>LISTEN</span>
            </>
          )}
        </button>
      </div>

      {/* Inline Audio Progress Bar when active */}
      {isCurrent && (
        <div className="w-full h-[3px] bg-[rgba(16,41,26,0.12)]">
          <div
            className="h-full bg-[#4f8a12] transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}

      {/* Details & Interactive Controls */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#6a7a6f]">
            <span className="text-[#4f8a12] font-semibold">{mix.genre}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDate(mix.createdAt)}</span>
          </div>

          <h3 className="font-semibold text-lg text-[#10291a] group-hover:text-[#4f8a12] transition-colors leading-snug line-clamp-2 tracking-tight">
            {mix.title}
          </h3>

          {mix.description && (
            <p className="text-xs text-[#2c4434] leading-relaxed line-clamp-2">
              {mix.description}
            </p>
          )}
        </div>

        {/* Optional Expandable Tracklist for Nonstops */}
        {tracklist.length > 0 && (
          <div className="border-t border-[rgba(16,41,26,0.1)] pt-2.5">
            <button
              type="button"
              onClick={() => setIsTracklistOpen((prev) => !prev)}
              className="cursor-pointer flex items-center justify-between w-full font-mono text-xs font-medium uppercase tracking-wider text-[#10291a] hover:text-[#4f8a12] transition"
            >
              <span className="flex items-center gap-1.5">
                <ListMusic className="w-3.5 h-3.5 text-[#4f8a12]" />
                <span>Tracklist ({tracklist.length})</span>
              </span>
              {isTracklistOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {isTracklistOpen && (
              <div className="mt-2 p-2.5 rounded-md bg-[#f6f7f4] border border-[rgba(16,41,26,0.12)] max-h-28 overflow-y-auto space-y-1 text-[11px] text-[#10291a]">
                {tracklist.map((tr, i) => (
                  <div key={i} className="truncate">
                    {tr}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Footer: Genuine Plays + Like + Comment + Share + MP3 Download */}
        <div className="pt-3 border-t border-[rgba(16,41,26,0.1)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3 text-[#6a7a6f]">
            <span className="font-mono tabular-nums text-[11px] font-medium text-[#10291a]">
              {mix.playsCount} plays
            </span>

            <button
              type="button"
              onClick={() => onLike(mix.id)}
              className={`cursor-pointer flex items-center gap-1 transition ${
                isLiked ? 'text-[#4f8a12] font-semibold' : 'text-[#2c4434] hover:text-[#4f8a12]'
              }`}
              title={isLiked ? 'Unlike' : 'Like'}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#4f8a12] text-[#4f8a12]' : ''}`} />
              <span className="tabular-nums">{mix.likesCount}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenComments?.(mix.id, trackType, mix.title)}
              className="cursor-pointer flex items-center gap-1 text-[#2c4434] hover:text-[#4f8a12] transition"
              title="Comments"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="tabular-nums">{commentCount}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="cursor-pointer text-[#2c4434] hover:text-[#4f8a12] transition"
              title="Share link"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#4f8a12]" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {mix.audioUrl && (
            <a
              href={`/.netlify/functions/download-audio?url=${encodeURIComponent(mix.audioUrl)}&title=${encodeURIComponent(mix.title)}`}
              download={`${mix.title.replace(/[^a-zA-Z0-9._-]/g, '_')}.mp3`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#10291a] hover:bg-[#c6f35c] text-white hover:text-[#10291a] font-mono text-[11px] font-medium uppercase tracking-wider transition"
              title={`Download ${mix.title}`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
