import React from "react";
import { motion } from "framer-motion";
import { Mic2, Play } from "lucide-react";
import { PODCAST_ID } from "@/constants/testIds";
import { PODCASTS } from "@/lib/data";
import { Reveal, Waveform } from "@/components/motion/MotionPrimitives";

const Podcast = () => {
  return (
    <section
      data-testid={PODCAST_ID.root}
      id="podcast"
      className="relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-14 md:mb-20">
          <Reveal><span className="overline">05 — Press & Podcast</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4 max-w-4xl">
              Conversations<br />
              <span className="italic font-normal text-[#F3F2EE]/75">In Studio Lighting.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {PODCASTS.map((p, i) => (
            <motion.article
              key={p.title}
              data-testid={PODCAST_ID.card(i)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="card-lift relative rounded-3xl overflow-hidden border border-white/8 group"
            >
              <div className="relative aspect-[4/5]">
                <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/20" />
                <div className="absolute top-5 left-5 w-11 h-11 rounded-full glass-strong flex items-center justify-center">
                  <Mic2 size={16} className="text-[#FF5E00]" />
                </div>
                <div className="absolute top-5 right-5 px-3 py-1 rounded-full glass">
                  <span className="overline text-[#F3F2EE]/80">{p.duration}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="overline text-[#FF5E00]">{p.host}</span>
                  <h3 className="font-display text-2xl md:text-3xl tracking-tight mt-2 leading-tight">
                    {p.title}
                  </h3>
                  <div className="mt-5 flex items-center justify-between">
                    <Waveform bars={20} className="h-5" />
                    <button className="w-11 h-11 rounded-full bg-[#FF5E00] grid place-items-center transition-transform group-hover:scale-110">
                      <Play size={16} className="text-black ml-0.5" fill="currentColor" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Podcast;
