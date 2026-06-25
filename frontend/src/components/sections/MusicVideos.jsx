import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { VIDEO } from "@/constants/testIds";
import { VIDEOS } from "@/lib/data";
import { Reveal } from "@/components/motion/MotionPrimitives";

const MusicVideos = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      data-testid={VIDEO.root}
      id="videos"
      className="relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <Reveal><span className="overline">03 — Visual Catalog</span></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4">
                Music Videos<br />
                <span className="italic font-normal text-[#F3F2EE]/75">+ Live Sessions</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-md text-[#F3F2EE]/65 leading-relaxed">
              Cinematic visuals across official drops, live shows, acoustic sessions and behind-the-scenes.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {VIDEOS.map((v, i) => (
            <motion.a
              key={v.title}
              data-testid={VIDEO.card(i)}
              href={v.youtube}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/8 group block transition-all duration-700 ${
                hovered !== null && hovered !== i ? "opacity-50 blur-[1px] scale-[0.99]" : "opacity-100"
              }`}
            >
              <img
                src={v.poster}
                alt={v.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.6s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass">
                <span className="overline text-[#FF5E00]">{v.category}</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-16 h-16 rounded-full bg-[#FF5E00] flex items-center justify-center ember-glow">
                  <Play size={22} className="text-black ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-xl md:text-2xl tracking-tight">{v.title}</h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MusicVideos;
