import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Headphones, Sparkles } from "lucide-react";
import { HERO } from "@/constants/testIds";
import { ARTIST, HERO_VISUALS } from "@/lib/data";
import { MagneticButton, Particles } from "@/components/motion/MotionPrimitives";

const Hero = () => {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 600], [1, 1.18]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const titleY = useTransform(scrollY, [0, 600], [0, 120]);

  const [imgIndex, setImgIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setImgIndex((i) => (i + 1) % HERO_VISUALS.length), 5200);
    return () => clearInterval(t);
  }, []);

  const scrollNext = () => {
    const el = document.getElementById("persona");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      data-testid={HERO.root}
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-end pb-16 md:pb-24"
    >
      {/* Layered cinematic backgrounds */}
      <motion.div style={{ scale, opacity }} className="absolute inset-0 z-0">
        {HERO_VISUALS.map((src, i) => (
          <motion.div
            key={src}
            initial={false}
            animate={{ opacity: i === imgIndex ? 1 : 0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "saturate(0.85) contrast(1.05)",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-[#030305]/45 to-[#030305]/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030305]/85 via-transparent to-transparent" />
      </motion.div>

      <Particles count={42} className="z-[1]" />

      {/* Overline & meta strip top */}
      <div className="absolute top-28 md:top-32 left-0 right-0 z-10 px-6 md:px-12">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF5E00] animate-pulse" />
            <span className="overline text-[#F3F2EE]/70">Live • Booking 2026</span>
          </div>
          <div className="hidden md:flex items-center gap-3 overline text-[#F3F2EE]/55">
            <span>Mumbai</span><span className="opacity-50">/</span>
            <span>Delhi</span><span className="opacity-50">/</span>
            <span>Toronto</span><span className="opacity-50">/</span>
            <span>London</span>
          </div>
        </div>
      </div>

      {/* Title block */}
      <motion.div style={{ y: titleY }} className="relative z-10 w-full px-6 md:px-12">
        <div className="mx-auto max-w-[1440px]">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overline block mb-5"
          >
            Indian Global Artist
          </motion.span>

          <motion.h1
            data-testid={HERO.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-display tracking-tighter leading-[0.85] text-[#F3F2EE] text-glow"
            style={{ fontSize: "clamp(3rem, 12vw, 11rem)" }}
          >
            VAIBHAV<br />
            <span className="italic font-normal text-[#F3F2EE]/90">Kundra</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans-display uppercase tracking-[0.32em] text-[11px] md:text-sm text-[#F3F2EE]/70 mt-6 md:mt-8"
          >
            {ARTIST.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 md:mt-14 flex flex-wrap gap-3 md:gap-4 items-center"
          >
            <MagneticButton strength={14}>
              <button
                data-testid={HERO.bookBtn}
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex items-center gap-2 bg-[#FF5E00] text-black font-sans-display uppercase tracking-[0.22em] text-[12px] px-7 py-4 rounded-full hover:bg-[#FF7A26] transition-colors ember-glow"
              >
                <Sparkles size={16} />
                Book For Concerts
              </button>
            </MagneticButton>

            <MagneticButton strength={14}>
              <button
                data-testid={HERO.collabBtn}
                onClick={() => document.getElementById("collabs")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 glass-strong text-[#F3F2EE] font-sans-display uppercase tracking-[0.22em] text-[12px] px-7 py-4 rounded-full hover:border-[#FF5E00]/40 transition-colors"
              >
                Brand Collaborations
              </button>
            </MagneticButton>

            <MagneticButton strength={14}>
              <a
                data-testid={HERO.listenBtn}
                href={ARTIST.spotifyArtistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#F3F2EE]/80 font-sans-display uppercase tracking-[0.22em] text-[12px] px-3 py-4 hover:text-[#FF5E00] transition-colors"
              >
                <Headphones size={16} />
                Listen Now
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={scrollNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#F3F2EE]/60 hover:text-[#FF5E00] transition-colors"
        aria-label="Scroll down"
      >
        <span className="overline">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
};

export default Hero;
