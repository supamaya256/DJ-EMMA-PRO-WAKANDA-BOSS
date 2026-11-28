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
      id: 'portrait-sunglasses',
      src: '/assets/aistudio/download_036376fa.jpg',
      title: 'DJ EMMA PRO · Studio Session',
      category: 'portraits',
      caption: 'DJ EMMA PRO – Ugandan DJ & Creative Professional.',
    },
    {
      id: 'portrait-editorial',
      src: '/assets/aistudio/Serious_Young_Man_in_Thrasher_Shirt_717e5736.png',
      title: 'DJ EMMA PRO · Official Feature Portrait',
      category: 'portraits',
      caption: 'Main promotional portrait from Kampala, Uganda.',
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
    {
      id: 'portrait-stage',
      src: '/assets/aistudio/file_000000004a80821193402a6d1202b9b2_20123475.png',
      title: 'Serere to Kampala Artist Showcase',
      category: 'branding',
      caption: 'Visual branding and career showcase from Serere District to Kampala.',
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
      className="w-full text-[#10291a] py-16 sm:py-20 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-10"
    >
      <ScrollReveal>
        <div className="bg-[#ffffff] border border-[rgba(16,41,26,0.12)] rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="moss-chip">06 · PHOTOGRAPHS &amp; CREATIVE ARTWORK</span>
            <h2 className="font-medium text-3xl sm:text-5xl text-[#10291a] tracking-[-0.04em] leading-none">
              Official Gallery
            </h2>
            <p className="text-sm text-[#4a5a4f] max-w-2xl leading-relaxed">
              Authentic studio photography, official DJ EMMA PRO branding, and published cover artwork.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'ALL PHOTOS' },
              { id: 'portraits', label: 'PORTRAITS' },
              { id: 'branding', label: 'ARTWORK' },
              { id: 'releases', label: 'MIX COVERS & NEWS' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`cursor-pointer px-4 py-2 rounded-md font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition ${
                  filter === tab.id
                    ? 'bg-[#10291a] text-[#c6f35c]'
                    : 'bg-[#f6f7f4] text-[#10291a] border border-[rgba(16,41,26,0.16)] hover:border-[#10291a]'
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
          <Camera className="w-10 h-10 text-[#4f8a12] mx-auto" />
          <p className="text-sm text-[#4a5a4f]">No visuals in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group cursor-pointer text-left bg-[#ffffff] border border-[rgba(16,41,26,0.12)] hover:border-[#10291a] rounded-xl overflow-hidden transition"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#dfe3e0]">
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain sm:object-cover object-top img-smooth-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10291a]/65 via-transparent to-transparent opacity-60 pointer-events-none" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#10291a] text-[#c6f35c] flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h3 className="font-semibold text-sm text-[#10291a] group-hover:text-[#4f8a12] transition truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-[#4a5a4f] line-clamp-1">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#10291a]/92 backdrop-blur-md flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
            className="cursor-pointer absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#10291a] hover:bg-[#c6f35c] flex items-center justify-center transition"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxItem.src}
            alt={lightboxItem.title}
            className="max-w-full max-h-[80vh] object-contain rounded-lg border-2 border-[#c6f35c]/70 shadow-2xl"
          />
          <div className="mt-4 text-center max-w-xl">
            <h4 className="font-semibold text-base text-white">{lightboxItem.title}</h4>
            <p className="text-xs text-[#e7ebe8]/85 mt-1">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
