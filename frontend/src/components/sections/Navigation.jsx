import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "@/constants/testIds";
import { MagneticButton } from "@/components/motion/MotionPrimitives";

const SECTIONS = [
  { id: "persona", label: "Persona" },
  { id: "music", label: "Music" },
  { id: "videos", label: "Videos" },
  { id: "reels", label: "Reels" },
  { id: "podcast", label: "Press" },
  { id: "collabs", label: "Collabs" },
  { id: "timeline", label: "Journey" },
  { id: "booking", label: "Book" },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid={NAV.root}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div
          className={`flex items-center justify-between transition-all duration-500 rounded-full ${
            scrolled ? "nav-glass-dark px-5 py-2.5" : "px-2"
          }`}
        >
          <button
            data-testid={NAV.logo}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display text-xl md:text-2xl tracking-tighter text-[#F3F2EE]"
          >
            VAIBHAV<span className="text-[#FF5E00]">.</span>
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                data-testid={NAV.link(s.id)}
                onClick={() => goTo(s.id)}
                className="font-sans-display text-[12px] uppercase tracking-[0.22em] text-[#F3F2EE]/70 hover:text-[#FF5E00] transition-colors"
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton strength={10} className="hidden md:block">
              <button
                data-testid={NAV.bookCta}
                onClick={() => goTo("booking")}
                className="font-sans-display uppercase tracking-[0.2em] text-[11px] px-5 py-2.5 rounded-full bg-[#FF5E00] text-black hover:bg-[#FF7A26] transition-colors"
              >
                Book Now
              </button>
            </MagneticButton>
            <button
              data-testid={NAV.menuTrigger}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center"
              aria-label="Open menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mx-auto max-w-[1440px] px-6 md:px-10 mt-3"
          >
            <div className="glass-strong rounded-3xl p-6 grid grid-cols-2 gap-3">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  data-testid={NAV.menuItem(s.id)}
                  onClick={() => goTo(s.id)}
                  className="text-left font-sans-display uppercase tracking-[0.2em] text-[12px] text-[#F3F2EE]/80 py-2"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
