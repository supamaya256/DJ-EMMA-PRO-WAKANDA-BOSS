import React, { useEffect, useRef, useState } from 'react';
import { ArtistInfo, HomepageConfig, LiveMix, NonstopMix, NewsPost } from '../types';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261106_025717_906b686d-9a9a-4dea-bab4-ae2454f8390e.mp4';
const PLATE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031618_8ce6dca1-972d-429d-8d13-bf0691c37848.png&w=2400&q=88';
const CUTOUT_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_031657_baaa3380-5ece-482a-a623-a1838fd7653c.png&w=2400&q=90';
const ROCK_SHEET_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025635_82593f6a-1cf7-41c1-94ac-96fb89ebfd1a.png&w=2400&q=85';
const MAST_STILL_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025630_9a37a1e0-2547-4973-8160-c75205993914.png&w=1400&q=82';
const ISLAND_CLOUDS_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_025545_b003e5cc-e68f-4fee-b686-c217a5d81eea.png&w=1400&q=82';

interface MosslineHeroStoryProps {
  artist: ArtistInfo;
  homepage: HomepageConfig;
  liveMixes: LiveMix[];
  nonstops: NonstopMix[];
  newsPosts: NewsPost[];
  onJumpToSection: (sectionId: string) => void;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const MosslineHeroStory: React.FC<MosslineHeroStoryProps> = ({
  artist,
  homepage,
  liveMixes,
  nonstops,
  newsPosts,
  onJumpToSection,
}) => {
  const storyRef = useRef<HTMLElement | null>(null);
  const camRef = useRef<HTMLDivElement | null>(null);
  const camFRef = useRef<HTMLDivElement | null>(null);
  const cutImgRef = useRef<HTMLImageElement | null>(null);
  const plateRef = useRef<HTMLImageElement | null>(null);
  const cvRef = useRef<HTMLCanvasElement | null>(null);
  const vidRef = useRef<HTMLVideoElement | null>(null);
  const fogRef = useRef<HTMLDivElement | null>(null);

  const l0Ref = useRef<HTMLDivElement | null>(null);
  const l1Ref = useRef<HTMLDivElement | null>(null);
  const l2Ref = useRef<HTMLDivElement | null>(null);
  const l3Ref = useRef<HTMLDivElement | null>(null);
  const l4Ref = useRef<HTMLDivElement | null>(null);

  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const heroH1Ref = useRef<HTMLHeadingElement | null>(null);
  const heroLineRef = useRef<HTMLSpanElement | null>(null);
  const heroLineSpanRef = useRef<HTMLSpanElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const capRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);

  const rk1Ref = useRef<HTMLDivElement | null>(null);
  const rk3Ref = useRef<HTMLDivElement | null>(null);

  const visRef = useRef<HTMLDivElement | null>(null);
  const visWordRefs = useRef<HTMLSpanElement[]>([]);
  const visChipRef = useRef<HTMLSpanElement | null>(null);
  const visPRef = useRef<HTMLParagraphElement | null>(null);

  const acctWordRefs = useRef<HTMLSpanElement[]>([]);
  const hsRefs = useRef<HTMLButtonElement[]>([]);

  const credRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);
  const spkRef = useRef<SVGPolylineElement | null>(null);
  const featRefs = useRef<HTMLButtonElement[]>([]);
  const progBarRef = useRef<HTMLDivElement | null>(null);

  const solRef = useRef<HTMLElement | null>(null);
  const statRefs = useRef<HTMLDivElement[]>([]);

  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  const publishedLive = liveMixes.filter((m) => m.isPublished);
  const publishedNonstops = nonstops.filter((n) => n.isPublished);
  const publishedNews = newsPosts.filter((p) => p.isPublished);

  const totalPlays = [...publishedLive, ...publishedNonstops].reduce(
    (sum, item) => sum + (item.playsCount || 0),
    0
  );
  const totalReleases = publishedLive.length + publishedNonstops.length;

  const totalPlaysRef = useRef(totalPlays);
  totalPlaysRef.current = totalPlays;

  const acctWordsText =
    'DJ EMMA PRO blends Afrobeats, Dancehall, Amapiano and Ugandan hits with custom DJ drops, graphic design and creative branding — built for unforgettable crowd energy.';
  const acctWords = acctWordsText.split(' ');

  const visionLines = [
    ['From', 'Eastern', 'Uganda'],
    ['to', 'Global', 'Stages,'],
    ['THE', 'WAKANDA', 'BOSS'],
  ];

  // Hero fern-overlap geometric layout + Frame-cached video scrubbing + Per-frame rAF scroll choreography
  useEffect(() => {
    const story = storyRef.current;
    const cam = camRef.current;
    const camF = camFRef.current;
    const cutImg = cutImgRef.current;
    const plate = plateRef.current;
    const cv = cvRef.current;
    const vid = vidRef.current;
    const fog = fogRef.current;
    if (!story || !cam || !camF || !cutImg || !plate || !cv || !vid || !fog) return;

    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let cancelled = false;

    const layoutHero = () => {
      const heroCopy = heroCopyRef.current;
      const heroH1 = heroH1Ref.current;
      const heroLine = heroLineRef.current;
      const heroLineSpan = heroLineSpanRef.current;
      if (!heroCopy || !heroH1 || !heroLine || !heroLineSpan) return;

      const W = window.innerWidth;
      const H = window.innerHeight;
      if (W <= 820) {
        heroCopy.style.top = '';
        heroH1.style.fontSize = '';
        heroLine.style.whiteSpace = '';
        return;
      }

      heroLine.style.whiteSpace = 'nowrap';
      const bw = W * 1.06;
      const bh = H * 1.12;
      const k = Math.max(bw / 1600, bh / 900);
      const fernTop = -0.09 * H + (bh - 900 * k) / 2 + 245 * k + 0.06 * H;
      let fs = Math.min(104, 72 * k);
      heroH1.style.fontSize = `${fs}px`;
      const lw = heroLineSpan.getBoundingClientRect().width;
      if (lw > W * 0.86 && lw > 0) {
        fs = fs * ((W * 0.86) / lw);
        heroH1.style.fontSize = `${fs}px`;
      }
      const blockH = heroCopy.getBoundingClientRect().height;
      heroCopy.style.top = `${fernTop + 0.5 * fs - blockH}px`;
    };

    const FPS = 24;
    let NF = 121;
    let frames: Array<Blob | undefined> = new Array(NF);
    let cached = 0;
    let want = 0;
    let shown = -1;
    let busy = false;

    const grab = document.createElement('canvas');
    grab.width = 1600;
    grab.height = 900;
    const gctx = grab.getContext('2d');

    const sizeCv = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(cv.clientWidth * dpr));
      const h = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        shown = -1;
      }
    };

    const nearest = (idx: number) => {
      if (frames[idx]) return idx;
      for (let k = 1; k < NF; k++) {
        if (idx + k < NF && frames[idx + k]) return idx + k;
        if (idx - k >= 0 && frames[idx - k]) return idx - k;
      }
      return -1;
    };

    const drawWant = () => {
      if (busy || cancelled) return;
      const t = nearest(want);
      if (t < 0 || t === shown) return;
      const blob = frames[t];
      if (!blob) return;
      busy = true;
      createImageBitmap(blob)
        .then((bmp) => {
          if (cancelled) {
            bmp.close();
            return;
          }
          const cw = cv.width;
          const ch = cv.height;
          const bw = bmp.width;
          const bh = bmp.height;
          const sc = Math.max(cw / bw, ch / bh);
          const dw = bw * sc;
          const dh = bh * sc;
          ctx.clearRect(0, 0, cw, ch);
          ctx.drawImage(bmp, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
          bmp.close();
          shown = t;
          busy = false;
          if (nearest(want) !== shown) drawWant();
        })
        .catch(() => {
          busy = false;
        });
    };

    let cacheStarted = false;
    const stepSeekCache = (startIdx: number) => {
      let i = startIdx;
      const nextSeek = () => {
        if (cancelled || i >= NF) return;
        if (frames[i]) {
          i++;
          nextSeek();
          return;
        }
        vid.currentTime = Math.min(i / FPS, (vid.duration || 5.04) - 0.01);
      };
      const onSeek = () => {
        if (cancelled) return;
        if (!frames[i] && gctx) {
          try {
            gctx.drawImage(vid, 0, 0, 1600, 900);
            const idx = i;
            grab.toBlob(
              (b) => {
                if (b && !frames[idx] && !cancelled) {
                  frames[idx] = b;
                  cached++;
                  if (idx === want) drawWant();
                }
                i++;
                if (i < NF) nextSeek();
                else vid.removeEventListener('seeked', onSeek);
              },
              'image/jpeg',
              0.86
            );
            return;
          } catch {}
        }
        i++;
        if (i < NF) nextSeek();
        else vid.removeEventListener('seeked', onSeek);
      };
      vid.addEventListener('seeked', onSeek);
      nextSeek();
    };

    const startVideoCache = () => {
      if (cacheStarted || cancelled) return;
      cacheStarted = true;
      if (vid.duration && isFinite(vid.duration)) {
        NF = Math.max(2, Math.round(vid.duration * FPS));
        frames = new Array(NF);
      }

      if (gctx) {
        try {
          gctx.drawImage(vid, 0, 0, 1600, 900);
          grab.toBlob(
            (b) => {
              if (b && !frames[0] && !cancelled) {
                frames[0] = b;
                cached++;
                drawWant();
              }
            },
            'image/jpeg',
            0.9
          );
        } catch {}
      }

      if ('requestVideoFrameCallback' in vid) {
        const onVFC = (_now: number, meta: any) => {
          if (cancelled) return;
          const i = Math.min(NF - 1, Math.round((meta.mediaTime || vid.currentTime) * FPS));
          if (i > 0 && !frames[i] && gctx) {
            try {
              gctx.drawImage(vid, 0, 0, 1600, 900);
              const idx = i;
              grab.toBlob(
                (b) => {
                  if (b && !frames[idx] && !cancelled) {
                    frames[idx] = b;
                    cached++;
                    if (idx === want) drawWant();
                  }
                },
                'image/jpeg',
                0.86
              );
            } catch {}
          }
          if (!vid.ended && cached < NF) {
            (vid as any).requestVideoFrameCallback(onVFC);
          }
        };
        (vid as any).requestVideoFrameCallback(onVFC);
        vid.play().catch(() => {
          stepSeekCache(1);
        });
      } else {
        stepSeekCache(0);
      }
    };

    if (vid.readyState >= 2) {
      startVideoCache();
    } else {
      vid.addEventListener('loadeddata', startVideoCache, { once: true });
    }

    const spk = spkRef.current;
    const spkLen = spk && spk.getTotalLength ? spk.getTotalLength() : 230;
    if (spk) {
      spk.style.strokeDasharray = String(spkLen);
      spk.style.strokeDashoffset = String(spkLen);
    }

    let statsRan = false;
    const runStats = () => {
      if (statsRan) return;
      statsRan = true;
      const start = performance.now();
      const step = (now: number) => {
        if (cancelled) return;
        const t = clamp((now - start) / 1600);
        const e = ease(t);
        statRefs.current.forEach((el) => {
          if (!el) return;
          const to = parseFloat(el.getAttribute('data-to') || '0');
          const dec = parseInt(el.getAttribute('data-dec') || '0', 10);
          const comma = el.getAttribute('data-comma') === '1';
          const val = to * e;
          if (dec > 0) {
            el.textContent = val.toFixed(dec);
          } else {
            const r = Math.round(val);
            el.textContent = comma ? r.toLocaleString('en-US') : String(r);
          }
        });
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    let mx = 0;
    let my = 0;
    let sx = 0;
    let sy = 0;
    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      my = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let sp = 0;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;

      const rect = story.getBoundingClientRect();
      const span = Math.max(1, story.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / span);
      sp += (p - sp) * (1 - Math.pow(0.86, dt / 16.7));
      if (Math.abs(p - sp) < 0.0002) sp = p;

      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;

      // Scrub video
      const vp = ease(seg(sp, 0.05, 0.7));
      want = Math.round(vp * (NF - 1));
      drawWant();

      // Shared camera transform
      const camTx = `translate3d(${-sx * 18}px, ${-sy * 12 + (1 - vp) * window.innerHeight * 0.06}px, 0) scale(${1 + 0.02 * (1 - vp)})`;
      cam.style.transform = camTx;
      camF.style.transform = camTx;

      // Seamless handoff from plate + front fern cut-out into canvas frame 0
      const ho = shown < 0 ? 0 : shown === 0 ? seg(sp, 0.06, 0.105) : 1;
      const hoOp = 1 - ho;
      plate.style.opacity = String(hoOp);
      plate.style.visibility = hoOp <= 0 ? 'hidden' : 'visible';
      camF.style.opacity = String(hoOp);
      camF.style.visibility = hoOp > 0 && cutImg.complete ? 'visible' : 'hidden';

      // Hero L0 & L1
      const h = seg(sp, 0.02, 0.1);
      if (heroCopyRef.current && l0Ref.current) {
        heroCopyRef.current.style.transform = `translate3d(${-sx * 10}px, ${-h * 80 - sy * 6}px, 0) scale(${1 + h * 0.12})`;
        heroCopyRef.current.style.filter = `blur(${h * 14}px)`;
        heroCopyRef.current.style.opacity = String(1 - h);
        l0Ref.current.style.visibility = h >= 1 ? 'hidden' : 'visible';
      }

      if (hudRef.current && capRef.current && hintRef.current && l1Ref.current) {
        hudRef.current.style.transform = `translate3d(${sx * 26}px, ${sy * 18 - h * 40}px, 0)`;
        hudRef.current.style.opacity = String(1 - seg(sp, 0.02, 0.08));
        const chOp = 1 - seg(sp, 0.01, 0.05);
        capRef.current.style.opacity = String(chOp);
        hintRef.current.style.opacity = String(chOp);
        l1Ref.current.style.visibility = h >= 1 ? 'hidden' : 'visible';
      }

      // Floating rocks fly-past
      const fp = seg(sp, 0.02, 0.2);
      const fe = fp * fp;
      [rk1Ref.current, rk3Ref.current].forEach((rk) => {
        if (!rk) return;
        if (fp >= 1) {
          rk.style.visibility = 'hidden';
          return;
        }
        rk.style.visibility = 'visible';
        const x = parseFloat(rk.getAttribute('data-x') || '0');
        const y = parseFloat(rk.getAttribute('data-y') || '0');
        const d = parseFloat(rk.getAttribute('data-d') || '1');
        rk.style.transform = `translate3d(${x * fp * 70 + sx * -24 * d}vw, ${y * fp * 60 + sy * -16 * d}vh, 0) scale(${1 + fe * 1.6 * d})`;
        rk.style.filter = `blur(${fe * 5 * d}px)`;
      });

      // Rolling fog bank
      const fg = ease(seg(sp, 0.38, 0.47));
      if (fg <= 0) {
        fog.style.visibility = 'hidden';
      } else {
        fog.style.visibility = 'visible';
        fog.style.opacity = String(fg);
        fog.style.transform = `translate3d(${(fg - 1) * 18 + sx * -10}vw, ${sy * -6}px, 0)`;
      }

      // Vision L2
      const vIn = seg(sp, 0.16, 0.27);
      const vOut = seg(sp, 0.34, 0.42);
      const visAmt = vIn * (1 - vOut);
      if (l2Ref.current) {
        if (visAmt <= 0) {
          l2Ref.current.style.visibility = 'hidden';
        } else {
          l2Ref.current.style.visibility = 'visible';
          visWordRefs.current.forEach((w, i) => {
            if (!w) return;
            const k = clamp(vIn * 1.6 - i * 0.08);
            w.style.transform = `translate3d(0, ${(1 - k) * 30 - vOut * 60}px, 0)`;
            w.style.filter = `blur(${(1 - k) * 12 + vOut * 14}px)`;
            w.style.opacity = String(k * (1 - vOut));
          });
          const subOp = String(clamp(vIn * 2 - 0.6) * (1 - vOut));
          const subTy = `translate3d(0, ${-vOut * 50}px, 0)`;
          if (visChipRef.current) {
            visChipRef.current.style.opacity = subOp;
            visChipRef.current.style.transform = subTy;
          }
          if (visPRef.current) {
            visPRef.current.style.opacity = subOp;
            visPRef.current.style.transform = subTy;
          }
        }
      }

      // Accounting & Hotspots L3
      const aIn = seg(sp, 0.45, 0.55);
      const aOut = seg(sp, 0.63, 0.68);
      const aAmt = aIn * (1 - aOut);
      if (l3Ref.current) {
        if (aAmt <= 0) {
          l3Ref.current.style.visibility = 'hidden';
        } else {
          l3Ref.current.style.visibility = 'visible';
          const count = acctWordRefs.current.length || 1;
          acctWordRefs.current.forEach((w, i) => {
            if (!w) return;
            const k = clamp(aIn * 2.2 - (i / count) * 1.2);
            w.style.opacity = String((0.15 + 0.85 * k) * (1 - aOut));
            w.style.filter = `blur(${(1 - k) * 6 + aOut * 10}px)`;
          });
          hsRefs.current.forEach((hs, i) => {
            if (!hs) return;
            const k = seg(sp, 0.49 + i * 0.02, 0.53 + i * 0.02);
            hs.style.transform = `translate3d(${sx * -30}px, ${sy * -20}px, 0) scale(${k * (1 - aOut)})`;
          });
        }
      }

      // Station L4
      const sIn = seg(sp, 0.72, 0.82);
      if (l4Ref.current) {
        if (sIn <= 0) {
          l4Ref.current.style.visibility = 'hidden';
        } else {
          l4Ref.current.style.visibility = 'visible';
          if (credRef.current) {
            credRef.current.style.opacity = String(sIn);
            credRef.current.style.transform = `translate3d(0, ${(1 - sIn) * 30}px, 0)`;
            credRef.current.style.filter = `blur(${(1 - sIn) * 8}px)`;
          }
          const cIn = ease(seg(sp, 0.74, 0.86));
          if (cardRef.current) {
            cardRef.current.style.opacity = String(cIn);
            cardRef.current.style.transform = `perspective(900px) translate3d(${sx * -14}px, ${(1 - cIn) * 60 + sy * -10}px, 0) rotateY(${sx * 8}deg) rotateX(${-sy * 8}deg)`;
          }
          if (numRef.current) {
            const targetPlays = totalPlaysRef.current;
            numRef.current.textContent = Math.round(targetPlays * seg(sp, 0.76, 0.9)).toLocaleString('en-US');
          }
          if (spk) {
            spk.style.strokeDashoffset = String(spkLen * (1 - seg(sp, 0.77, 0.92)));
          }
          featRefs.current.forEach((ft, i) => {
            if (!ft) return;
            const k = ease(seg(sp, 0.76 + i * 0.025, 0.82 + i * 0.025));
            ft.style.opacity = String(k);
            ft.style.transform = `translateX(${(1 - k) * 40}px)`;
          });
        }
      }

      if (progBarRef.current) {
        progBarRef.current.style.transform = `scaleX(${sp})`;
      }

      if (!statsRan && solRef.current && solRef.current.getBoundingClientRect().top <= window.innerHeight * 0.6) {
        runStats();
      }

      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      sizeCv();
      drawWant();
      layoutHero();
    };

    sizeCv();
    layoutHero();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(layoutHero);
    }
    window.addEventListener('resize', onResize, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  const hotspots = [
    { left: '12%', top: '58%', label: 'Origin', value: 'Serere, Teso' },
    { left: '33%', top: '41%', label: 'Base city', value: artist.baseLocation || 'Kampala, UG' },
    { left: '70%', top: '66%', label: 'Live mixes', value: `${publishedLive.length} published` },
    { left: '83%', top: '47%', label: 'Nonstops', value: `${publishedNonstops.length} sessions` },
  ];

  const stationServices = artist.services.slice(0, 4);
  const serviceRows = [
    ...stationServices.map((s) => s.title),
    `Direct Bookings (${artist.phone})`,
  ];

  return (
    <>
      {/* ==================================================================== */}
      {/* PINNED 640VH SCROLL STORY (MOSSLINE FLOATING MOSS ISLAND FLY-IN)     */}
      {/* ==================================================================== */}
      <section id="story" ref={storyRef} className="moss-story">
        <div className="moss-stage">
          {/* 1. Camera Box */}
          <div id="cam" ref={camRef} className="moss-cam">
            <canvas id="cv" ref={cvRef} />
            <img
              id="plate"
              ref={plateRef}
              className="moss-plate"
              src={PLATE_URL}
              alt="Floating moss island backdrop for DJ EMMA PRO"
              referrerPolicy="no-referrer"
            />
            <div className="moss-mist" />
          </div>

          {/* 2. Hidden Fly-In Video */}
          <video
            id="push"
            ref={vidRef}
            src={VIDEO_URL}
            muted
            playsInline
            preload="auto"
            crossOrigin="anonymous"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 2,
              height: 2,
              opacity: 0,
              pointerEvents: 'none',
            }}
          />

          {/* 3. Rolling Noise Fog Bank */}
          <div id="fog" ref={fogRef} className="moss-fog">
            <div className="moss-f0" />
            <div className="moss-f1" />
            <div className="moss-f2" />
          </div>

          {/* 4. Layer L0: Hero Headline */}
          <div id="L0" ref={l0Ref} className="moss-layer">
            <div id="heroCopy" ref={heroCopyRef} className="moss-hero-copy">
              <span className="moss-chip">{artist.alias || 'THE WAKANDA BOSS'}</span>
              <h1 id="heroH1" ref={heroH1Ref}>
                <span className="line" id="heroLine" ref={heroLineRef}>
                  <span id="heroLineSpan" ref={heroLineSpanRef}>
                    {homepage.heroTitle || artist.stageName} · Living Sound
                  </span>
                </span>
              </h1>
            </div>
          </div>

          {/* 5. Front Cut-out Island (.moss-camF) */}
          <div id="camF" ref={camFRef} className="moss-cam moss-camF">
            <img
              id="cutImg"
              ref={cutImgRef}
              src={CUTOUT_URL}
              alt=""
              referrerPolicy="no-referrer"
            />
          </div>

          {/* 6. Two Floating Rock Sprites */}
          <div ref={rk1Ref} className="moss-rock moss-rk1" data-x="-.3" data-y="-.6" data-d="1.3">
            <div className="bob">
              <img src={ROCK_SHEET_URL} alt="" referrerPolicy="no-referrer" />
            </div>
          </div>

          <div ref={rk3Ref} className="moss-rock moss-rk3" data-x="1" data-y=".55" data-d="1.8">
            <div className="bob">
              <img src={ROCK_SHEET_URL} alt="" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* 7. Layer L1: HUD, Caption, Scroll Hint */}
          <div id="L1" ref={l1Ref} className="moss-layer">
            <div id="hud" ref={hudRef} className="moss-hud">
              <div className="moss-xhair" />
              <span className="moss-chip">SERERE ➔ KAMPALA</span>
              <pre>{`LAT  0.3476° N\nLON 32.5825° E\nUGANDA · BOSS`}</pre>
              <div className="moss-brack" />
            </div>

            <div id="cap" ref={capRef} className="moss-cap">
              Ugandan DJ &amp; creative artist.
              <br />
              Live mixes, nonstops,
              <br />
              drops &amp; graphic branding.
            </div>

            <div id="hint" ref={hintRef} className="moss-hint">
              <span className="moss-hint-circ">
                <i />
              </span>
              <span>SCROLL TO EXPLORE</span>
            </div>
          </div>

          {/* Layer L2: Vision */}
          <div id="L2" ref={l2Ref} className="moss-layer" style={{ visibility: 'hidden' }}>
            <div id="vis" ref={visRef} className="moss-vis">
              <span ref={visChipRef} className="moss-chip">
                {artist.stageName} · Vision
              </span>
              <h2>
                {visionLines.map((line, lIdx) => (
                  <React.Fragment key={lIdx}>
                    {line.map((word, wIdx) => (
                      <React.Fragment key={`${lIdx}-${wIdx}`}>
                        <span
                          ref={(el) => {
                            if (el) visWordRefs.current[lIdx * 3 + wIdx] = el;
                          }}
                        >
                          {word}
                        </span>
                        {wIdx < line.length - 1 ? ' ' : ''}
                      </React.Fragment>
                    ))}
                    {lIdx < visionLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>
              <p ref={visPRef}>
                From Serere District in Eastern Uganda to Kampala’s main stages —
                <br />
                authentic sound, energetic mixes and Wakanda visuals.
              </p>
            </div>
          </div>

          {/* Layer L3: Landscape Accounting & Hotspots */}
          <div id="L3" ref={l3Ref} className="moss-layer" style={{ visibility: 'hidden' }}>
            <p className="moss-acct">
              {acctWords.map((w, i) => (
                <React.Fragment key={i}>
                  <span
                    ref={(el) => {
                      if (el) acctWordRefs.current[i] = el;
                    }}
                  >
                    {w}
                  </span>
                  {i < acctWords.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </p>

            {hotspots.map((hs, i) => (
              <button
                key={hs.label}
                ref={(el) => {
                  if (el) hsRefs.current[i] = el;
                }}
                type="button"
                onClick={() => setActiveHotspot((prev) => (prev === i ? null : i))}
                className={`moss-hs ${activeHotspot === i ? 'on' : ''}`}
                style={{ left: hs.left, top: hs.top }}
              >
                <span className="dot" />
                <span className="lbl">
                  {hs.label}
                  <em>{hs.value}</em>
                </span>
              </button>
            ))}
          </div>

          {/* Layer L4: Studio Station & Metrics */}
          <div id="L4" ref={l4Ref} className="moss-layer" style={{ visibility: 'hidden' }}>
            <div ref={credRef} className="moss-cred">
              <div className="moss-cred-lbl">✕ Studio Booth 07</div>
              {artist.tagline}
            </div>

            <div ref={cardRef} className="moss-card">
              <h4>
                Verified stream
                <br />
                activity
              </h4>
              <div className="sub moss-mono">DJ EMMA PRO · Live Archive</div>
              <div className="big">
                <span ref={numRef}>0</span>
                <span className="unit">PLAYS</span>
              </div>
              <span className="tag moss-chip">+{totalReleases} MIXES</span>
              <svg className="spark" width="220" height="70" viewBox="0 0 220 70">
                <polyline
                  ref={spkRef}
                  fill="none"
                  stroke="#c6f35c"
                  strokeWidth="1.6"
                  points="0,60 30,55 60,57 90,44 120,46 150,30 180,24 214,10"
                />
                <circle cx="90" cy="44" r="2.4" fill="#fff" />
                <circle cx="150" cy="30" r="2.4" fill="#fff" />
                <circle cx="214" cy="10" r="3.4" fill="#c6f35c" />
              </svg>
              <div className="q moss-mono">MIXES · NONSTOPS · DROPS · ART</div>
            </div>

            <div className="moss-feats">
              {serviceRows.map((label, i) => (
                <button
                  key={label}
                  ref={(el) => {
                    if (el) featRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setActiveFeature((prev) => (prev === i ? null : i));
                    if (i === 0) onJumpToSection('live-mixes');
                    else if (i === 3) onJumpToSection('nonstops');
                    else if (i === 4) onJumpToSection('contact');
                    else onJumpToSection('about-me');
                  }}
                  className={`moss-feat ${activeFeature === i ? 'on' : ''}`}
                >
                  <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                  <span>{label}</span>
                  <span className="ar">→</span>
                </button>
              ))}
            </div>
          </div>

          {/* 8. Progress Bar */}
          <div className="moss-prog">
            <div ref={progBarRef} className="bar" />
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* BEAT 5: WHITE ROUNDED SLIDE-UP SOLUTIONS / DJ HIGHLIGHTS PANEL (#sol) */}
      {/* ==================================================================== */}
      <section id="sol" ref={solRef} className="moss-sol">
        <div className="max-w-7xl mx-auto">
          <div className="moss-sol-head">
            <div>
              <span className="moss-chip">{artist.stageName} · CRAFT</span>
              <h2>Sound engineering, branding and live energy</h2>
            </div>
            <p>{artist.bio}</p>
          </div>

          <div className="moss-cards">
            <button
              type="button"
              onClick={() => onJumpToSection('live-mixes')}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              className="moss-sc"
            >
              <div
                className="bg"
                style={{
                  backgroundImage: `url('${MAST_STILL_URL}')`,
                  backgroundPosition: '22% 70%',
                  backgroundSize: '260%',
                }}
              />
              <div className="ov" />
              <div className="top">
                <span className="moss-mono">[Live Club &amp; Concert Sets]</span>
                <span className="arr">→</span>
              </div>
              <div className="bot">
                <h3>
                  Afrobeats, Dancehall
                  <br />
                  &amp; Amapiano mixes
                </h3>
                <p>
                  Electrifying crowd-pulling sets spanning Ugandan hits and continental rhythms —
                  stream or download in high quality.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onJumpToSection('about-me')}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              className="moss-sc"
            >
              <div
                className="bg"
                style={{
                  backgroundImage: `url('${ISLAND_CLOUDS_URL}')`,
                  backgroundPosition: '50% 50%',
                  backgroundSize: '190%',
                }}
              />
              <div className="ov" />
              <div className="top">
                <span className="moss-mono">[Drops &amp; Creative Branding]</span>
                <span className="arr">→</span>
              </div>
              <div className="bot">
                <h3>
                  Custom DJ drops
                  <br />
                  &amp; visual design
                </h3>
                <p>
                  Signature studio voiceovers, radio jingles, event flyers, album artwork and
                  Wakanda Boss branding packages.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onJumpToSection('nonstops')}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              className="moss-sc"
            >
              <div
                className="bg"
                style={{
                  backgroundImage: `url('${MAST_STILL_URL}')`,
                  backgroundPosition: '62% 30%',
                  backgroundSize: '230%',
                }}
              />
              <div className="ov" />
              <div className="top">
                <span className="moss-mono">[Marathon Mixtapes]</span>
                <span className="arr">→</span>
              </div>
              <div className="bot">
                <h3>
                  Nonstop party
                  <br />
                  mixtape sessions
                </h3>
                <p>
                  Seamlessly blended party tapes with full tracklists, verified play counts and
                  instant direct MP3 downloads.
                </p>
              </div>
            </button>
          </div>

          <div className="moss-stats">
            <div className="moss-st">
              <div
                ref={(el) => {
                  if (el) statRefs.current[0] = el;
                }}
                className="n"
                data-to={String(totalReleases)}
                data-comma="1"
              >
                0
              </div>
              <div className="l moss-mono">Published releases</div>
            </div>

            <div className="moss-st">
              <div
                ref={(el) => {
                  if (el) statRefs.current[1] = el;
                }}
                className="n"
                data-to={String(totalPlays)}
                data-comma="1"
              >
                0
              </div>
              <div className="l moss-mono">Verified plays</div>
            </div>

            <div className="moss-st">
              <div
                ref={(el) => {
                  if (el) statRefs.current[2] = el;
                }}
                className="n"
                data-to={String(publishedNews.length)}
              >
                0
              </div>
              <div className="l moss-mono">News dispatches</div>
            </div>

            <div className="moss-st">
              <div
                ref={(el) => {
                  if (el) statRefs.current[3] = el;
                }}
                className="n"
                data-to={String(artist.services.length)}
              >
                0
              </div>
              <div className="l moss-mono">Creative services</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
