import React, { useEffect, useRef } from 'react';
import { ArtistInfo, HomepageConfig, LiveMix, NonstopMix, NewsPost } from '../types';

interface VeliaShowcaseProps {
  artist: ArtistInfo;
  homepage: HomepageConfig;
  liveMixes: LiveMix[];
  nonstops: NonstopMix[];
  newsPosts: NewsPost[];
  onJumpToSection: (sectionId: string) => void;
}

const VIDEOS = {
  'v-hero':
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261022_054532_4648c53b-8840-4872-b054-016a86833f5c.mp4',
  'v-bento':
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261022_054543_65a4e3d3-ce77-45a9-8917-60ce35999ea7.mp4',
};

const HERO_BG =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093821_db49f268-cd69-4ac0-b92b-e0b8a7062322.png';
const BENTO_BG =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093819_8ee49f04-c4b4-4be9-9788-e5f7030697ce.png';

// Authentic DJ EMMA PRO photographs & emblem stored in /public/assets/aistudio/
const PHOTO_WAKANDA = '/assets/aistudio/1000355629_1467eab5.png';
const PHOTO_THRASHER = '/assets/aistudio/Serious_Young_Man_in_Thrasher_Shirt_717e5736.png';
const PHOTO_SUNGLASSES = '/assets/aistudio/download_036376fa.jpg';
const PHOTO_STAGE_BANNER = '/assets/aistudio/WhatsApp_Image_2026-11-12_at_9.07.01_AM_d9477edb.jpeg';
const PHOTO_EMBLEM = '/assets/aistudio/Glossy_DJ_Emma_Pro_Emblem__1__be0e7f62.png';

const SMALL_MARK = (
  <svg viewBox="0 0 40 40" fill="#2a1a12" aria-hidden="true">
    <path d="M5 5h13v13H5zM22 22h13v13H22z" />
    <path d="M22 5a13 13 0 0 1 13 13H22zM18 35A13 13 0 0 1 5 22h13z" />
  </svg>
);

export const VeliaShowcase: React.FC<VeliaShowcaseProps> = ({
  artist,
  homepage,
  liveMixes,
  nonstops,
  newsPosts,
  onJumpToSection,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const publishedLive = liveMixes.filter((m) => m.isPublished);
  const publishedNonstops = nonstops.filter((n) => n.isPublished);
  const publishedNews = newsPosts.filter((p) => p.isPublished);

  const totalReleases = publishedLive.length + publishedNonstops.length;
  const totalPlays = [...publishedLive, ...publishedNonstops].reduce(
    (sum, item) => sum + (item.playsCount || 0),
    0
  );

  const latestRelease =
    publishedLive[0] ||
    publishedNonstops[0] || {
      title: 'The Wakanda Boss Official Mixtape',
      genre: 'Afrobeats · Dancehall · Amapiano',
      coverUrl: PHOTO_EMBLEM,
    };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    document.documentElement.classList.add('js');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    const timeouts: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((res) => {
        const id = window.setTimeout(res, ms);
        timeouts.push(id);
      });

    // 1) Background ambient videos fade out still fallback once playing
    Object.entries(VIDEOS).forEach(([id, url]) => {
      const v = document.getElementById(id) as HTMLVideoElement | null;
      const still = document.querySelector(`[data-fallback="${id}"]`) as HTMLElement | null;
      if (!v) return;
      v.src = url;
      const onPlaying = () => {
        if (still) {
          still.style.transition = 'opacity 1.2s';
          still.style.opacity = '0';
        }
      };
      v.addEventListener('playing', onPlaying, { once: true });
      v.play().catch(() => {});
    });

    // 2) Split headings into words cleanly (idempotent across StrictMode)
    root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      if (el.dataset.splitDone === '1') return;
      el.dataset.splitDone = '1';
      let i = 0;
      const walk = (node: Node) => {
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            (n.textContent || '').split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(' '));
                return;
              }
              const w = document.createElement('span');
              w.className = 'w';
              const s = document.createElement('span');
              s.textContent = part;
              s.style.setProperty('--i', String(i++));
              w.appendChild(s);
              frag.appendChild(w);
            });
            n.parentNode?.replaceChild(frag, n);
          } else if (n.nodeType === 1 && (n as Element).tagName !== 'BR') {
            walk(n);
          }
        });
      };
      walk(el);
    });

    // 3) Count-up animation
    const countUp = (el: HTMLElement) => {
      const end = +(el.dataset.count || 0);
      const t0 = performance.now();
      const dur = reduce ? 1 : 2000;
      const tick = (t: number) => {
        if (cancelled) return;
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // 4) Reveal on scroll for .rv and [data-split]
    const reveal = (el: HTMLElement) => {
      if (el.classList.contains('in')) return;
      el.classList.add('in');
      el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
      if (el.id === 'gauge-card') {
        const arc = document.getElementById('g-arc');
        if (arc) arc.style.strokeDashoffset = String(252 * (1 - 0.94));
      }
      if (el.id === 'match-card') {
        const ring = document.getElementById('ring-arc');
        if (ring) ring.style.strokeDashoffset = String(163.4 * (1 - 0.94));
      }
    };

    const targets = Array.from(document.querySelectorAll<HTMLElement>('.rv,[data-split]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            reveal(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((el) => io.observe(el));

    const sweep = () => {
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.94 && r.bottom > 0) reveal(el);
      });
    };
    const rafId = requestAnimationFrame(() => requestAnimationFrame(sweep));
    window.addEventListener('load', sweep);

    // 5) Hero #studio dual-column typing + visual reveal
    root.querySelectorAll<HTMLElement>('#studio .ai-t').forEach((el) => {
      const fullText = el.dataset.text || '';
      el.innerHTML = '<span class="ghost"></span><span class="live"></span>';
      if (el.firstChild) el.firstChild.textContent = fullText;
    });

    const typeInto = (el: HTMLElement, text: string, speed = 14) =>
      new Promise<void>((res) => {
        const live = el.querySelector('.live');
        if (!live) return res();
        if (reduce) {
          live.textContent = text;
          return res();
        }
        live.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
        const timer = window.setTimeout(() => {
          if (cancelled) return res();
          live.textContent = '';
          let k = 0;
          const step = () => {
            if (cancelled) return res();
            k += 2;
            live.textContent = text.slice(0, k);
            if (k < text.length) {
              const t2 = window.setTimeout(step, speed);
              timeouts.push(t2);
            } else {
              res();
            }
          };
          step();
        }, 650);
        timeouts.push(timer);
      });

    const runColumn = async (items: HTMLElement[], done?: () => void) => {
      await wait(reduce ? 0 : 1200);
      for (const m of items) {
        if (cancelled) return;
        m.classList.add('show');
        if (m.id === 'hero-fig') m.classList.add('in');
        const t = m.querySelector<HTMLElement>('.ai-t');
        if (t) await typeInto(t, t.dataset.text || '');
        else await wait(reduce ? 0 : 380);
      }
      if (!cancelled && done) done();
    };

    runColumn(Array.from(root.querySelectorAll<HTMLElement>('#studio .chat .msg')), () => {
      const track = document.getElementById('hero-track');
      if (track) track.style.width = '84%';
    });
    runColumn(Array.from(root.querySelectorAll<HTMLElement>('#studio .prod .msg')));

    // 6) Parallax for massive central portrait in #stage
    const hand = document.getElementById('hand-img');
    const stage = document.getElementById('stage');
    const onScroll = () => {
      if (!reduce && hand && stage) {
        const r = stage.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height))
        );
        hand.style.transform = `translate3d(0,${(-p * 12).toFixed(2)}%,0)`;
      }
    };

    let ticking = false;
    const scrollListener = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', scrollListener, { passive: true });
    onScroll();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('load', sweep);
      window.removeEventListener('scroll', scrollListener);
    };
  }, []);

  return (
    <div ref={rootRef}>
      {/* ==================================================================== */}
      {/* SECTION 1 — HERO (#hero)                                             */}
      {/* ==================================================================== */}
      <section className="hero" id="hero">
        <div className="wrap">
          <div className="hero-head">
            <h1
              className="h-display split"
              data-split
              style={{ '--base': '150ms' } as React.CSSProperties}
            >
              {homepage.heroTitle || 'DJ EMMA PRO'},
              <br />
              {homepage.heroSubtitle || 'Wakanda Boss'}
            </h1>
            <p
              className="hero-sub rv"
              style={{ '--base': '700ms' } as React.CSSProperties}
            >
              {artist.tagline} — Proudly from Serere District, based in Kampala, Uganda.
            </p>
          </div>

          <div
            className="hero-card rv rv-scale"
            style={{ '--base': '850ms' } as React.CSSProperties}
          >
            <video
              className="media"
              id="v-hero"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={HERO_BG}
            />
            <img className="media kb" data-fallback="v-hero" src={HERO_BG} alt="" />
            <div className="shade" />

            <div id="studio" className="studio">
              <div className="chat">
                <div className="chat-top msg">
                  <span>Wakanda Creative Desk · Kampala, UG</span>
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                    <path
                      d="M1 1l4 4 4-4"
                      stroke="#4b3a30"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="bubble msg">
                  Prepare a high-energy Kampala club session, nonstop party mix &amp; visual branding
                  by DJ EMMA PRO.
                </div>

                <div className="ai msg">
                  <div className="ai-ic">{SMALL_MARK}</div>
                  <div
                    className="ai-t"
                    data-text="Blending Afrobeats, Dancehall, Amapiano & Ugandan anthems with precision transitions, studio-mastered DJ drops, and signature Wakanda Boss graphic direction."
                  />
                </div>

                <div className="bubble msg">Highlight Serere roots and Kampala mainstage impact.</div>

                <div className="ai msg">
                  <div className="ai-ic">{SMALL_MARK}</div>
                  <div
                    className="ai-t"
                    data-text="Locked in! From Serere District in the Teso Region to Kampala's premier stages — nonstop live energy, bold artwork, and direct booking readiness."
                  />
                </div>

                <div className="cd msg">
                  <div>
                    <small>ARTIST PROFILE</small>
                    <strong>THE WAKANDA BOSS</strong>
                  </div>
                  <div className="slider">
                    <small>Live · Drops · Design</small>
                    <div className="track">
                      <b id="hero-track" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="prod">
                <span className="msg">DJ EMMA PRO · Studio Portrait</span>
                <figure id="hero-fig" className="msg">
                  <img
                    src={PHOTO_WAKANDA}
                    alt="DJ EMMA PRO wearing Wakanda t-shirt and white sunglasses"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 2 — BENTO SHOWCASE (#features)                               */}
      {/* ==================================================================== */}
      <section className="s-bento" id="features">
        <div className="wrap">
          <div className="bento-shell">
            <video
              className="media"
              id="v-bento"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={BENTO_BG}
            />
            <img className="media kb" data-fallback="v-bento" src={BENTO_BG} alt="" />

            <div className="sec-head">
              <span className="eyebrow rv">Uganda&apos;s Premier DJ &amp; Creative Studio</span>
              <h2 className="h2 split" data-split>
                Sound Engineering with
                <br />
                <span className="lt">Wakanda Vision</span>
              </h2>
              <p className="lead rv" style={{ '--d': '3' } as React.CSSProperties}>
                From live Kampala decks to nonstop party tapes, custom DJ drops, and graphic branding
                — everything craft-built by DJ EMMA PRO.
              </p>
            </div>

            <div className="bento">
              {/* Card 1: Massive full-bleed portrait + bio & CTA */}
              <div
                className="card c-big rv"
                style={{ '--d': '1' } as React.CSSProperties}
              >
                <img
                  src={PHOTO_THRASHER}
                  alt="DJ EMMA PRO editorial portrait"
                />
                <div>
                  <h3>
                    Serere Roots,
                    <br />
                    <span>Kampala Stages.</span>
                  </h3>
                  <p className="desc">
                    From Serere District in Eastern Uganda to Kampala&apos;s finest entertainment
                    venues, representing culture through music and design.
                  </p>
                </div>

                <div>
                  <div className="avatars">
                    <div className="avatars-stack">
                      <img src={PHOTO_WAKANDA} alt="DJ EMMA PRO Wakanda Edition" />
                      <img src={PHOTO_SUNGLASSES} alt="DJ EMMA PRO Studio Session" />
                      <img src={PHOTO_EMBLEM} alt="DJ EMMA PRO Official Emblem" />
                    </div>
                    <span>
                      {totalReleases} Published Mixes · {totalPlays.toLocaleString()} Plays
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn-white"
                    onClick={() => onJumpToSection('live-mixes')}
                  >
                    Stream Live Mixes
                  </button>
                </div>
              </div>

              {/* Card 2: Branding & Stage Visuals Collage */}
              <div
                className="card c-pad rv"
                style={{ '--d': '2' } as React.CSSProperties}
              >
                <div className="collage">
                  <img
                    src={PHOTO_WAKANDA}
                    alt="DJ EMMA PRO Wakanda portrait"
                  />
                  <img
                    src={PHOTO_EMBLEM}
                    alt="DJ EMMA PRO metallic emblem"
                  />
                </div>
                <div className="txt">
                  <h4>Live Club &amp; Concert Mixing</h4>
                  <p>
                    Electrifying sets spanning Afrobeats, Dancehall, Amapiano &amp; Ugandan hits with
                    razor-sharp live timing.
                  </p>
                </div>
              </div>

              {/* Card 3: Animated 94% Gauge */}
              <div
                className="card c-pad rv"
                id="gauge-card"
                style={{ '--d': '3' } as React.CSSProperties}
              >
                <div className="gauge">
                  <svg
                    viewBox="0 0 180 100"
                    style={{ width: '180px', height: '110px', overflow: 'visible' }}
                  >
                    <defs>
                      <linearGradient id="gg" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="#a9c6e6" />
                        <stop offset="100%" stopColor="#e9a77d" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M10 95 A80 80 0 0 1 170 95"
                      fill="none"
                      stroke="rgba(42,26,18,.1)"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      id="g-arc"
                      d="M10 95 A80 80 0 0 1 170 95"
                      fill="none"
                      stroke="url(#gg)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="252"
                      strokeDashoffset="252"
                      style={{ transition: 'stroke-dashoffset 2.2s cubic-bezier(.22,1,.36,1)' }}
                    />
                  </svg>
                  <div className="val">
                    <span data-count="94">0</span>%
                  </div>
                  <div className="ends">
                    <span>Standard</span>
                    <span>Wakanda Pro</span>
                  </div>
                </div>
                <div className="txt">
                  <h4>Custom DJ Drops &amp; Intros</h4>
                  <p>
                    Signature studio-grade DJ drops, radio jingles, and crisp promotional voiceovers
                    tailored for your sound.
                  </p>
                </div>
              </div>

              {/* Card 4: Staggered Platform Checklist */}
              <div
                className="card c-pad rv"
                style={{ '--d': '4' } as React.CSSProperties}
              >
                <div className="rows">
                  <div className="row" style={{ '--i': 0 } as React.CSSProperties}>
                    <img src={PHOTO_WAKANDA} alt="Live Mixes thumbnail" />
                    <div>
                      <b>Live Club Sets</b>
                      <em>{publishedLive.length} published sessions</em>
                    </div>
                    <span className="ok">
                      <svg width="9" height="7" viewBox="0 0 9 7" fill="none" aria-hidden="true">
                        <path
                          d="M1 3.5l2.5 2.5L8 1"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="row" style={{ '--i': 1 } as React.CSSProperties}>
                    <img src={PHOTO_THRASHER} alt="Nonstop Tapes thumbnail" />
                    <div>
                      <b>Nonstop Party Tapes</b>
                      <em>{publishedNonstops.length} marathon mixes</em>
                    </div>
                    <span className="ok">
                      <svg width="9" height="7" viewBox="0 0 9 7" fill="none" aria-hidden="true">
                        <path
                          d="M1 3.5l2.5 2.5L8 1"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="row" style={{ '--i': 2 } as React.CSSProperties}>
                    <img src={PHOTO_STAGE_BANNER} alt="Official Dispatches thumbnail" />
                    <div>
                      <b>News &amp; Events</b>
                      <em>{publishedNews.length} official dispatches</em>
                    </div>
                    <span className="ok">
                      <svg width="9" height="7" viewBox="0 0 9 7" fill="none" aria-hidden="true">
                        <path
                          d="M1 3.5l2.5 2.5L8 1"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="txt">
                  <h4>Coherent Sound &amp; Visuals</h4>
                  <p>
                    Every mixtape, live performance, flyer, and announcement synced across the
                    Wakanda ecosystem.
                  </p>
                </div>
              </div>

              {/* Card 5: Insight portrait + live status */}
              <div
                className="card c-pad rv"
                style={{ '--d': '5' } as React.CSSProperties}
              >
                <div className="insight">
                  <img
                    src={PHOTO_SUNGLASSES}
                    alt="DJ EMMA PRO studio sunglasses portrait"
                  />
                  <div className="chip">
                    <span className="green-dot" />
                    <span>Kampala Studio Active</span>
                  </div>
                </div>
                <div className="txt">
                  <h4>Graphic Design &amp; Branding</h4>
                  <p>
                    Bespoke album artwork, event flyers, 3D emblems, and high-impact promotional
                    visuals built in-house.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 3 — MASSIVE PORTRAIT PRODUCTION STAGE (#stage-section)       */}
      {/* ==================================================================== */}
      <section className="s-prod" id="stage-section">
        <div className="wrap">
          <div className="prod-shell">
            <div className="sec-head">
              <span className="eyebrow rv">Identity, Studio &amp; Stage</span>
              <h2 className="h2 split" data-split>
                From Turntables to
                <br />
                <span className="lt">Full Visual Identity</span>
              </h2>
              <p className="lead rv" style={{ '--d': '3' } as React.CSSProperties}>
                Every photo, nonstop tape, and custom drop crafted directly by DJ EMMA PRO — ready
                for club stages, events, and streams worldwide.
              </p>
            </div>

            <div className="stage" id="stage">
              {/* Left Column */}
              <div className="col">
                <div
                  className="g-card rv"
                  style={{ '--d': '1' } as React.CSSProperties}
                >
                  <span className="lbl">Official Photography</span>
                  <div className="thumbs">
                    <img
                      src={PHOTO_WAKANDA}
                      alt="DJ EMMA PRO Wakanda photo"
                      onClick={() => onJumpToSection('gallery')}
                    />
                    <img
                      src={PHOTO_THRASHER}
                      alt="DJ EMMA PRO Editorial photo"
                      onClick={() => onJumpToSection('gallery')}
                    />
                    <img
                      src={PHOTO_SUNGLASSES}
                      alt="DJ EMMA PRO Studio photo"
                      onClick={() => onJumpToSection('gallery')}
                    />
                  </div>
                  <button
                    type="button"
                    className="g-foot w-full cursor-pointer"
                    onClick={() => onJumpToSection('gallery')}
                  >
                    <span>Explore full gallery</span>
                    <span className="g-foot-dot">
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path
                          d="M2.5 6h7M6.5 2.5L10 6l-3.5 3.5"
                          stroke="#3b2116"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </div>

                <div
                  className="g-card build rv"
                  style={{ '--d': '2' } as React.CSSProperties}
                >
                  <span className="lbl">Verified Credentials</span>
                  <h5>Artist Telemetry</h5>
                  <ul>
                    <li>
                      <span>Alias</span>
                      <strong>{artist.alias}</strong>
                    </li>
                    <li>
                      <span>Origin</span>
                      <strong>Serere District, Teso</strong>
                    </li>
                    <li>
                      <span>Base</span>
                      <strong>{artist.baseLocation}</strong>
                    </li>
                  </ul>
                  <div className="bar">
                    <div className="t">
                      <b />
                    </div>
                    <span>Active</span>
                  </div>
                </div>
              </div>

              {/* Center Massive Full-Height Vertical Portrait */}
              <div
                className="hand rv"
                style={{ '--d': '2' } as React.CSSProperties}
              >
                <img
                  id="hand-img"
                  src={PHOTO_WAKANDA}
                  alt="DJ EMMA PRO — THE WAKANDA BOSS full portrait"
                />
              </div>

              {/* Right Column */}
              <div className="col">
                <div
                  className="g-card rv"
                  style={{ '--d': '3' } as React.CSSProperties}
                >
                  <span className="lbl">Featured Release</span>
                  <div className="hero-vis">
                    <img
                      src={latestRelease.coverUrl || PHOTO_EMBLEM}
                      alt={latestRelease.title}
                    />
                    <div className="min-w-0">
                      <h5 className="truncate">{latestRelease.title}</h5>
                      <em>{latestRelease.genre}</em>
                      <ul className="checks">
                        <li>Mastered MP3 streaming</li>
                        <li>Free listener downloads</li>
                        <li>Real-time likes &amp; comments</li>
                      </ul>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="view w-full"
                    onClick={() => onJumpToSection('live-mixes')}
                  >
                    <span>Stream all releases</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path
                        d="M2.5 7h9M8 3.5L11.5 7 8 10.5"
                        stroke="#2a1a12"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                <div
                  className="g-card rv"
                  id="match-card"
                  style={{ '--d': '4' } as React.CSSProperties}
                >
                  <span className="lbl">Direct Bookings</span>
                  <h5>Kampala &amp; East Africa</h5>
                  <em>{artist.phone} · WhatsApp Ready</em>
                  <div className="match-row">
                    <div className="ring">
                      <svg
                        viewBox="0 0 62 62"
                        style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}
                      >
                        <circle
                          cx="31"
                          cy="31"
                          r="26"
                          fill="none"
                          stroke="rgba(42,26,18,.08)"
                          strokeWidth="6"
                        />
                        <circle
                          id="ring-arc"
                          cx="31"
                          cy="31"
                          r="26"
                          fill="none"
                          stroke="#f2c94c"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray="163.4"
                          strokeDashoffset="163.4"
                          style={{
                            transition: 'stroke-dashoffset 2s cubic-bezier(.22,1,.36,1) .3s',
                          }}
                        />
                      </svg>
                      <span>
                        <b data-count="94" style={{ fontWeight: 500 }}>
                          0
                        </b>
                        %
                      </span>
                    </div>
                    <img
                      src={PHOTO_SUNGLASSES}
                      alt="DJ EMMA PRO official studio portrait"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
