import React from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Send } from "lucide-react";
import { REELS_ID } from "@/constants/testIds";
import { REELS } from "@/lib/data";
import { Reveal } from "@/components/motion/MotionPrimitives";

const Reels = () => {
  return (
    <section
      data-testid={REELS_ID.root}
      id="reels"
      className="relative py-28 md:py-36 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left text */}
          <div className="lg:sticky lg:top-32">
            <Reveal><span className="overline">04 — Viral Reels</span></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4">
                Snap.<br />
                Scroll.<br />
                <span className="italic font-normal text-[#FF5E00]">Replay.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-[#F3F2EE]/65 leading-relaxed">
                Vertical moments engineered for the feed — fan reactions, fits, snippets, and stage cuts.
                Designed to travel.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <a
                href="https://www.instagram.com/vaibhavkundra/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 font-sans-display uppercase tracking-[0.22em] text-[12px] text-[#FF5E00] hover:text-[#FF7A26] transition-colors"
              >
                Follow on Instagram →
              </a>
            </Reveal>
          </div>

          {/* Right reels stack */}
          <div className="relative">
            <div className="absolute -top-4 -bottom-4 left-1/2 -translate-x-1/2 w-[300px] md:w-[340px] rounded-[42px] glass-strong" />
            <div
              className="reel-snap relative h-[640px] md:h-[720px] w-[280px] md:w-[320px] mx-auto overflow-y-scroll rounded-[36px] border border-white/10"
            >
              {REELS.map((r, i) => (
                <motion.div
                  key={i}
                  data-testid={REELS_ID.item(i)}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative h-[640px] md:h-[720px] w-full overflow-hidden"
                >
                  <img src={r.img} alt={r.caption} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
                  <div className="absolute right-3 bottom-24 flex flex-col gap-5 text-[#F3F2EE]">
                    <button className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.18em] font-sans-display">
                      <span className="w-10 h-10 rounded-full glass flex items-center justify-center"><Heart size={16} /></span>
                      12.4K
                    </button>
                    <button className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.18em] font-sans-display">
                      <span className="w-10 h-10 rounded-full glass flex items-center justify-center"><MessageCircle size={16} /></span>
                      842
                    </button>
                    <button className="flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.18em] font-sans-display">
                      <span className="w-10 h-10 rounded-full glass flex items-center justify-center"><Send size={16} /></span>
                      Share
                    </button>
                  </div>
                  <div className="absolute left-4 right-16 bottom-6">
                    <span className="overline text-[#F3F2EE]/70">@vaibhavkundra</span>
                    <p className="font-display text-xl tracking-tight mt-1">{r.caption}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reels;
