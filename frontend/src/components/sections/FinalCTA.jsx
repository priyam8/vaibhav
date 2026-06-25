import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA } from "@/constants/testIds";
import { ARTIST } from "@/lib/data";
import { MagneticButton, Particles, Reveal } from "@/components/motion/MotionPrimitives";

const buttons = [
  { id: "book", label: "Book Concert", target: "booking" },
  { id: "collab", label: "Collaborate", target: "booking" },
  { id: "advertise", label: "Advertise", target: "booking" },
  { id: "contact", label: "Management", target: "booking" },
];

const testIdMap = {
  book: FINAL_CTA.book,
  collab: FINAL_CTA.collab,
  advertise: FINAL_CTA.advertise,
  contact: FINAL_CTA.contact,
};

const FinalCTA = () => {
  return (
    <section
      data-testid={FINAL_CTA.root}
      id="final-cta"
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Backdrop crowd-lights effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[120vw] h-[80vh] rounded-full bg-[#FF5E00]/12 blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[60vw] h-[40vh] rounded-full bg-[#4A0A18]/30 blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[50vw] h-[40vh] rounded-full bg-[#3B4D61]/25 blur-[140px]" />
      </div>

      <Particles count={60} className="z-[1]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 text-center">
        <Reveal>
          <span className="overline">The Final Word</span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display tracking-tighter leading-[0.85] mt-6 mx-auto max-w-5xl text-glow"
            style={{ fontSize: "clamp(3rem, 11vw, 9.5rem)" }}>
            Bring Vaibhav<br />
            <span className="italic font-normal text-[#F3F2EE]/85">to your stage.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 mx-auto max-w-xl text-[#F3F2EE]/65 leading-relaxed">
            One artist. Five identities. Every stage from intimate clubs to stadium festivals.
            Let&apos;s make your event unforgettable.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap gap-3 md:gap-4 justify-center">
            {buttons.map((b, i) => (
              <MagneticButton key={b.id} strength={12}>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  data-testid={testIdMap[b.id]}
                  onClick={() => document.getElementById(b.target)?.scrollIntoView({ behavior: "smooth" })}
                  className={`group inline-flex items-center gap-2 font-sans-display uppercase tracking-[0.22em] text-[12px] px-7 py-4 rounded-full transition-colors ${
                    i === 0
                      ? "bg-[#FF5E00] text-black hover:bg-[#FF7A26] ember-glow"
                      : "glass-strong text-[#F3F2EE] hover:border-[#FF5E00]/40"
                  }`}
                >
                  {b.label}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </motion.button>
              </MagneticButton>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <p className="mt-12 font-sans-display uppercase tracking-[0.3em] text-[10px] text-[#F3F2EE]/40">
            {ARTIST.managementEmail}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default FinalCTA;
