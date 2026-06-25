import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";
import { MUSIC } from "@/constants/testIds";
import { TRACKS } from "@/lib/data";
import { Reveal, Waveform } from "@/components/motion/MotionPrimitives";

const MusicUniverse = () => {
  const [active, setActive] = useState(0);
  const track = TRACKS[active];

  return (
    <section
      data-testid={MUSIC.root}
      id="music"
      className="section-light relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-14 items-start">
          {/* Left header */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Reveal>
              <span className="overline">02 — Music Universe</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4">
                The<br />
                <span className="italic font-normal text-[#FF5E00]">Discography</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-[#F3F2EE]/65 leading-relaxed">
                From devotional anthems to viral pop. Tap a track — preview the cover, then stream
                on your service of choice.
              </p>
            </Reveal>

            {/* Vinyl */}
            <Reveal delay={0.3}>
              <div className="mt-10 relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 rounded-full bg-black border border-white/10 spin-slow flex items-center justify-center">
                  <div className="absolute inset-2 rounded-full border border-white/5" />
                  <div className="absolute inset-6 rounded-full border border-white/5" />
                  <div className="absolute inset-12 rounded-full border border-white/5" />
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-[#FF5E00]/50"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full glass">
                  <Waveform bars={18} className="h-5" />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Tracks list */}
          <div className="lg:col-span-7 space-y-3 md:space-y-4">
            {TRACKS.map((t, i) => (
              <motion.div
                key={t.title}
                data-testid={MUSIC.card(i)}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActive(i)}
                className={`group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 p-4 md:p-6 rounded-2xl border transition-all cursor-pointer ${
                  active === i
                    ? "border-[#FF5E00]/50 bg-white/[0.04]"
                    : "border-white/8 hover:border-white/20 hover:bg-white/[0.02]"
                }`}
              >
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden shrink-0">
                  <img src={t.cover} alt={t.title} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 grid place-items-center bg-black/40 transition-opacity ${active === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                    <Play size={20} className="text-[#FF5E00]" fill="currentColor" />
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="overline text-[#FF5E00]">{`0${i + 1}`}</span>
                    <span className="text-xs text-[#F3F2EE]/45 font-sans-display">{t.year}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl tracking-tight mt-1 truncate">
                    {t.title}
                  </h3>
                  {active === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.4 }}
                      className="mt-2"
                    >
                      <Waveform bars={32} className="h-6" />
                    </motion.div>
                  )}
                </div>

                <div className="flex items-center gap-2 md:gap-3">
                  <a
                    data-testid={MUSIC.spotify(i)}
                    href={t.spotify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-full bg-[#1DB954]/15 border border-[#1DB954]/30 text-[#1DB954] text-[10px] uppercase tracking-[0.18em] font-sans-display hover:bg-[#1DB954]/25 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Spotify
                  </a>
                  <a
                    data-testid={MUSIC.apple(i)}
                    href={t.apple}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white/8 border border-white/15 text-[#F3F2EE]/80 text-[10px] uppercase tracking-[0.18em] font-sans-display hover:bg-white/15 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Apple <ExternalLink size={10} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MusicUniverse;
