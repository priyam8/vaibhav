import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PERSONA } from "@/constants/testIds";
import { PERSONAS } from "@/lib/data";
import { Reveal } from "@/components/motion/MotionPrimitives";

const Persona = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-22%"]);

  return (
    <section
      data-testid={PERSONA.root}
      id="persona"
      ref={ref}
      className="section-light relative py-28 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-14 md:mb-20">
        <Reveal>
          <span className="overline">01 — Personas</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95] mt-4 max-w-4xl">
            Five Versions.<br />
            <span className="italic font-normal text-[#F3F2EE]/80">One Artist.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="font-body mt-6 max-w-xl text-[#F3F2EE]/65 leading-relaxed">
            Each chapter of Vaibhav&apos;s craft is a stage of its own &mdash; singer, performer, creator,
            influencer, storyteller. Move through the gallery.
          </p>
        </Reveal>
      </div>

      <motion.div style={{ x }} className="flex gap-6 md:gap-8 px-6 md:px-12 will-change-transform">
        {PERSONAS.map((p, i) => (
          <motion.article
            key={p.title}
            data-testid={PERSONA.card(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -10 }}
            className="relative shrink-0 w-[78vw] sm:w-[60vw] md:w-[420px] lg:w-[460px] aspect-[3/4] rounded-3xl overflow-hidden group cursor-pointer border border-white/8"
          >
            <img
              src={p.img}
              alt={p.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.6s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
              <span className="overline text-[#FF5E00]">0{i + 1}</span>
              <h3 className="font-display text-4xl md:text-5xl tracking-tighter mt-2 text-[#F3F2EE]">
                {p.title}
              </h3>
              <p className="font-body text-sm text-[#F3F2EE]/75 mt-3 max-w-[90%] leading-relaxed">
                {p.blurb}
              </p>
            </div>
            <div className="absolute top-5 right-5 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[#FF5E00] text-xs">↗</span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default Persona;
