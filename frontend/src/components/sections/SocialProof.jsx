import React from "react";
import { motion } from "framer-motion";
import { SOCIAL_PROOF } from "@/constants/testIds";
import { METRICS } from "@/lib/data";
import { CountUp, Reveal } from "@/components/motion/MotionPrimitives";

const SocialProof = () => {
  return (
    <section
      data-testid={SOCIAL_PROOF.root}
      id="social-proof"
      className="relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-14 md:mb-20 text-center">
          <Reveal><span className="overline">08 — Social Proof</span></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4">
              The Numbers<br />
              <span className="italic font-normal text-[#FF5E00]">Behind The Sound.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              data-testid={SOCIAL_PROOF.metric(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-6 md:p-9 card-lift relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#FF5E00]/10 blur-3xl" />
              <span className="overline text-[#FF5E00]">{m.source}</span>
              <div className="mt-4 font-display text-5xl md:text-7xl tracking-tighter leading-none text-[#F3F2EE]">
                <CountUp to={m.value} suffix={m.suffix} />
              </div>
              <p className="mt-3 font-sans-display uppercase tracking-[0.2em] text-[11px] text-[#F3F2EE]/65">
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
