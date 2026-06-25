import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COLLAB_ID } from "@/constants/testIds";
import { COLLABS } from "@/lib/data";
import { MagneticButton, Reveal } from "@/components/motion/MotionPrimitives";

const Collaborations = () => {
  // Double the array for seamless marquee loop
  const loop = [...COLLABS, ...COLLABS];

  return (
    <section
      data-testid={COLLAB_ID.root}
      id="collabs"
      className="section-light relative py-28 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-14 md:mb-20">
        <div className="grid lg:grid-cols-2 gap-10 items-end">
          <div>
            <Reveal><span className="overline">06 — Collaborations</span></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4">
                Brands<br />
                <span className="italic font-normal text-[#FF5E00]">We&apos;ve Built With.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-md text-[#F3F2EE]/65 leading-relaxed">
              Fashion, lifestyle, audio, beverage, and platforms &mdash; Vaibhav has crafted campaigns and
              co-creations across India&apos;s most ambitious brands.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030305] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030305] to-transparent z-10 pointer-events-none" />
        <div className="overflow-hidden">
          <div className="marquee-track flex gap-12 md:gap-20 whitespace-nowrap w-max">
            {loop.map((c, i) => (
              <div
                key={i}
                className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tighter text-[#F3F2EE]/35 hover:text-[#FF5E00] transition-colors duration-500 cursor-default"
              >
                {c}
                <span className="inline-block mx-6 md:mx-10 w-3 h-3 rounded-full bg-[#FF5E00]/40 align-middle" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-16 md:mt-24">
        <Reveal>
          <div className="glass-strong rounded-3xl p-8 md:p-14 flex flex-col md:flex-row gap-8 md:gap-10 items-start md:items-center justify-between">
            <div>
              <h3 className="font-display text-3xl md:text-5xl tracking-tighter leading-tight">
                Work with Vaibhav.
              </h3>
              <p className="mt-3 max-w-xl text-[#F3F2EE]/65 leading-relaxed">
                Campaigns, content series, brand integrations, festival sponsorships &mdash; let&apos;s build the
                next moment together.
              </p>
            </div>
            <MagneticButton strength={14}>
              <motion.button
                whileTap={{ scale: 0.96 }}
                data-testid={COLLAB_ID.ctaWorkWith}
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex items-center gap-3 bg-[#FF5E00] text-black font-sans-display uppercase tracking-[0.22em] text-[12px] px-7 py-4 rounded-full hover:bg-[#FF7A26] transition-colors"
              >
                Start a Collaboration
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Collaborations;
