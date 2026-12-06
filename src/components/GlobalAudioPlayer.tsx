import React from 'react';
import { useAudio } from '../context/AudioContext';
import { Play, Pause, Volume2, VolumeX, RotateCcw, RotateCw, Music2, Radio, Download, X } from 'lucide-react';

export const GlobalAudioPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    togglePlay,
    seek,
    setVolume,
    toggleMute,
    closePlayer,
  } = useAudio();

  if (!currentTrack) return null;

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    const h = Math.floor(m / 60);
    if (h > 0) {
      const remM = m % 60;
      return `${h}:${remM < 10 ? '0' : ''}${remM}:${s < 10 ? '0' : ''}${s}`;
    }
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(parseFloat(e.target.value));
  };

  const handleSkip = (seconds: number) => {
    seek(Math.max(0, Math.min(duration || 0, currentTime + seconds)));
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <aside
      className="fixed bottom-0 left-0 right-0 z-50 bg-[#2a1a12]/95 backdrop-blur-xl border-t border-[#e2875c]/35 shadow-[0_-8px_32px_rgba(42,26,18,0.45)] select-none"
      aria-label="DJ EMMA PRO Floating Audio Player"
    >
      {/* Top Slim Scrub / Progress Bar */}
      <div className="relative w-full h-1 sm:h-1.5 bg-white/10 hover:h-2 transition-all cursor-pointer overflow-hidden group">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#f2c94c] via-[#e2875c] to-[#d4612f]"
          style={{ width: `${progressPercent}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleSeekChange}
          aria-label="Seek track position"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      {/* Compact Main Player Content Row */}
      <div className="max-w-7xl mx-auto px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-2 sm:gap-4">
        {/* LEFT: Compact Song Cover & Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 sm:flex-initial max-w-[45%] sm:max-w-xs md:max-w-sm">
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-lg overflow-hidden shrink-0 border border-[#f2c94c]/45 bg-[#3b2116]">
            <img
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
            />
            {isPlaying && (
              <div className="absolute inset-0 bg-[#2a1a12]/55 flex items-center justify-center">
                <div className="flex items-end gap-0.5 h-3.5">
                  <span className="w-0.5 sm:w-1 bg-[#f2c94c] eq-bar-1 h-3.5" />
                  <span className="w-0.5 sm:w-1 bg-[#e2875c] eq-bar-2 h-3.5" />
                  <span className="w-0.5 sm:w-1 bg-[#f2c94c] eq-bar-3 h-3.5" />
                </div>
              </div>
            )}
          </div>

          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider bg-[#d4612f]/25 text-[#f2c94c]">
                {currentTrack.type === 'live' ? (
                  <>
                    <Radio className="w-2.5 h-2.5 mr-1 text-[#f2c94c]" />
                    Live
                  </>
                ) : (
                  <>
                    <Music2 className="w-2.5 h-2.5 mr-1 text-[#f2c94c]" />
                    Nonstop
                  </>
                )}
              </span>
              <span className="text-[10px] text-white/60 hidden md:inline truncate">
                {currentTrack.genre}
              </span>
            </div>

            <h4 className="text-xs sm:text-sm font-medium text-[#f6ede2] truncate mt-0.5" title={currentTrack.title}>
              {currentTrack.title}
            </h4>
          </div>
        </div>

        {/* CENTER: Compact Play/Pause & Skip Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            onClick={() => handleSkip(-10)}
            title="Rewind 10 seconds"
            className="p-1 sm:p-1.5 text-white/75 hover:text-white transition active:scale-90 cursor-pointer"
            aria-label="Rewind 10 seconds"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          <button
            onClick={togglePlay}
            title={isPlaying ? 'Pause' : 'Play'}
            aria-label={isPlaying ? 'Pause playback' : 'Start playback'}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#f2c94c] hover:bg-[#e2875c] text-[#2a1a12] flex items-center justify-center shadow-lg transition cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={() => handleSkip(10)}
            title="Forward 10 seconds"
            className="p-1 sm:p-1.5 text-white/75 hover:text-white transition active:scale-90 cursor-pointer"
            aria-label="Forward 10 seconds"
          >
            <RotateCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Time Counter */}
          <div className="text-[10px] sm:text-xs text-white/70 tabular-nums hidden xs:flex items-center gap-1 ml-1 sm:ml-2">
            <span className="text-white font-medium">{formatTime(currentTime)}</span>
            <span className="text-white/40">/</span>
            <span>{formatTime(duration || 0)}</span>
          </div>
        </div>

        {/* RIGHT: Volume Slider, Download & Close Button */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5">
            <button
              onClick={toggleMute}
              className="text-white/75 hover:text-white p-1 transition cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-rose-400" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume slider"
              className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#f2c94c]"
            />
          </div>

          {currentTrack.audioUrl && (
            <a
              href={`/.netlify/functions/download-audio?url=${encodeURIComponent(currentTrack.audioUrl)}&title=${encodeURIComponent(currentTrack.title)}`}
              download={`${currentTrack.title.replace(/[^a-zA-Z0-9._-]/g, '_')}.mp3`}
              title="Download Mix"
              className="flex items-center justify-center w-7 h-7 rounded-full bg-white/10 hover:bg-[#d4612f] text-white transition"
              aria-label="Download audio mix"
            >
              <Download className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            onClick={closePlayer}
            title="Close audio player and stop playback"
            aria-label="Close audio player"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-rose-500/40 text-white/75 hover:text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
