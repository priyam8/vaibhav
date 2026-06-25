import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { FAN_ID } from "@/constants/testIds";
import { FAN_WALL } from "@/lib/data";
import { Reveal } from "@/components/motion/MotionPrimitives";

const FanCommunity = () => {
  return (
    <section
      data-testid={FAN_ID.root}
      id="fans"
      className="section-light relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-14 md:mb-20 max-w-3xl">
          <Reveal><span className="overline">09 — Fan Community</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4">
              Voices From<br />
              <span className="italic font-normal text-[#FF5E00]">The Crowd.</span>
            </h2>
          </Reveal>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6 [&>*]:break-inside-avoid [&>*]:mb-5 md:[&>*]:mb-6">
          {FAN_WALL.map((f, i) => (
            <motion.div
              key={i}
              data-testid={FAN_ID.item(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-6 md:p-7 card-lift"
              style={{ height: 180 + (i % 4) * 40 }}
            >
              <Quote size={20} className="text-[#FF5E00]" />
              <p className="mt-4 font-body text-[#F3F2EE]/85 leading-relaxed">
                &ldquo;{f.note}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF5E00] to-[#4A0A18] grid place-items-center font-display text-sm">
                  {f.name[0]}
                </div>
                <span className="font-sans-display uppercase tracking-[0.2em] text-[11px] text-[#F3F2EE]/70">
                  {f.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FanCommunity;
