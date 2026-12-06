import React, { useState } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';
import { LiveMix, NonstopMix, NewsPost } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'portraits' | 'branding' | 'releases';
  caption: string;
}

interface GallerySectionProps {
  liveMixes: LiveMix[];
  nonstops: NonstopMix[];
  newsPosts: NewsPost[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  liveMixes,
  nonstops,
  newsPosts,
}) => {
  const [filter, setFilter] = useState<'all' | 'portraits' | 'branding' | 'releases'>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const staticPhotos: GalleryItem[] = [
    {
      id: 'portrait-wakanda',
      src: '/assets/aistudio/1000355629_1467eab5.png',
      title: 'DJ EMMA PRO · Wakanda Edition',
      category: 'portraits',
      caption: 'Official artist studio portrait in the signature Wakanda Boss tee & shades.',
    },
    {
      id: 'portrait-editorial',
      src: '/assets/aistudio/Serious_Young_Man_in_Thrasher_Shirt_717e5736.png',
      title: 'DJ EMMA PRO · Official Feature Portrait',
      category: 'portraits',
      caption: 'Main promotional portrait from Kampala, Uganda.',
    },
    {
      id: 'portrait-sunglasses',
      src: '/assets/aistudio/download_036376fa.jpg',
      title: 'DJ EMMA PRO · Studio Session',
      category: 'portraits',
      caption: 'DJ EMMA PRO – Ugandan DJ & Creative Professional.',
    },
    {
      id: 'banner-main',
      src: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_9.07.01_AM_d9477edb.jpeg',
      title: 'DJ EMMA PRO · Official Stage Visual',
      category: 'branding',
      caption: 'Widescreen stage backdrop and promotional artwork.',
    },
    {
      id: 'emblem-official',
      src: '/assets/aistudio/Glossy_DJ_Emma_Pro_Emblem__1__be0e7f62.png',
      title: 'DJ EMMA PRO · Official Emblem',
      category: 'branding',
      caption: 'Official emblem and graphic design mark by DJ EMMA PRO.',
    },
  ];

  const releaseVisuals: GalleryItem[] = [
    ...liveMixes
      .filter((m) => m.isPublished && m.coverUrl)
      .map((m) => ({
        id: `live-${m.id}`,
        src: m.coverUrl,
        title: m.title,
        category: 'releases' as const,
        caption: `Live Mix · ${m.genre}`,
      })),
    ...nonstops
      .filter((n) => n.isPublished && n.coverUrl)
      .map((n) => ({
        id: `nonstop-${n.id}`,
        src: n.coverUrl,
        title: n.title,
        category: 'releases' as const,
        caption: `Nonstop Mix · ${n.genre}`,
      })),
    ...newsPosts
      .filter((p) => p.isPublished && p.imageUrl)
      .map((p) => ({
        id: `news-${p.id}`,
        src: p.imageUrl!,
        title: p.title,
        category: 'releases' as const,
        caption: 'Official News Visual',
      })),
  ];

  const allItems = [...staticPhotos, ...releaseVisuals];
  const visibleItems =
    filter === 'all' ? allItems : allItems.filter((item) => item.category === filter);

  return (
    <section
      id="gallery"
      className="w-full text-[#2a1a12] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-10"
    >
      <ScrollReveal>
        <div className="bg-[#ece3d7]/75 border border-[rgba(42,26,18,0.1)] rounded-[28px] p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="velia-chip">Photographs &amp; creative artwork</span>
            <h2 className="font-normal text-3xl sm:text-5xl text-[#2a1a12] tracking-[-0.035em] leading-[1.02]">
              Official Gallery
            </h2>
            <p className="text-sm text-[#5b4a3f] max-w-2xl leading-relaxed">
              Authentic studio photography, official DJ EMMA PRO branding, and published cover artwork.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'portraits', label: 'Portraits' },
              { id: 'branding', label: 'Artwork' },
              { id: 'releases', label: 'Mix Covers & News' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs font-medium transition ${
                  filter === tab.id
                    ? 'bg-[#3b2116] text-[#f6ede2]'
                    : 'bg-[#faf5ee] text-[#2a1a12] border border-[rgba(42,26,18,0.14)] hover:border-[#d4612f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {visibleItems.length === 0 ? (
        <div className="studio-surface p-12 text-center space-y-2">
          <Camera className="w-10 h-10 text-[#d4612f] mx-auto" />
          <p className="text-sm text-[#5b4a3f]">No visuals in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group cursor-pointer text-left bg-[#faf5ee] border border-[rgba(42,26,18,0.1)] hover:border-[#3b2116] rounded-[24px] overflow-hidden transition hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ece3d7]">
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top img-smooth-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a1a12]/55 via-transparent to-transparent opacity-60 pointer-events-none" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#3b2116] text-[#f2c94c] flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h3 className="font-medium text-sm text-[#2a1a12] group-hover:text-[#d4612f] transition truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5b4a3f] line-clamp-1">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#2a1a12]/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
            className="cursor-pointer absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f6f0e7] text-[#2a1a12] hover:bg-[#f2c94c] flex items-center justify-center transition"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxItem.src}
            alt={lightboxItem.title}
            className="max-w-full max-h-[80vh] object-contain rounded-2xl border border-white/25 shadow-2xl"
          />
          <div className="mt-4 text-center max-w-xl">
            <h4 className="font-medium text-base text-white">{lightboxItem.title}</h4>
            <p className="text-xs text-white/75 mt-1">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
