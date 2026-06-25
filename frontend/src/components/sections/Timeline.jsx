import React from "react";
import { motion } from "framer-motion";
import { TIMELINE_ID } from "@/constants/testIds";
import { TIMELINE } from "@/lib/data";
import { Reveal } from "@/components/motion/MotionPrimitives";

const Timeline = () => {
  return (
    <section
      data-testid={TIMELINE_ID.root}
      id="timeline"
      className="section-light relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16 md:mb-24">
          <Reveal><span className="overline">07 — Journey</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4 max-w-4xl">
              A Decade<br />
              <span className="italic font-normal text-[#FF5E00]">In The Making.</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Center vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-20">
            {TIMELINE.map((t, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={t.year}
                  data-testid={TIMELINE_ID.item(i)}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-12% 0px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative grid md:grid-cols-2 gap-6 md:gap-16 ${isLeft ? "" : "md:[direction:rtl]"}`}
                >
                  {/* Dot */}
                  <span className="absolute left-6 md:left-1/2 top-2 w-3 h-3 rounded-full bg-[#FF5E00] ember-glow -translate-x-1/2" />

                  <div className={`pl-14 md:pl-0 md:[direction:ltr] ${isLeft ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                    <span className="font-display text-5xl md:text-7xl tracking-tighter text-[#F3F2EE]/30">
                      {t.year}
                    </span>
                  </div>
                  <div className={`pl-14 md:pl-0 md:[direction:ltr] ${isLeft ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                    <h3 className="font-display text-3xl md:text-4xl tracking-tight leading-tight">
                      {t.title}
                    </h3>
                    <p className="font-body mt-3 text-[#F3F2EE]/65 leading-relaxed max-w-md md:inline-block">
                      {t.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
