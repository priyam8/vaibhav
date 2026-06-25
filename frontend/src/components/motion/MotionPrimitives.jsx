import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

/** Magnetic button — wraps any children, tracks mouse and pulls slightly. */
export const MagneticButton = ({ children, strength = 18, className = "", ...rest }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    x.set((mx / r.width) * strength);
    y.set((my / r.height) * strength);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

/** Animated count-up. Triggers when in view. */
export const CountUp = ({ to = 0, duration = 1.8, suffix = "", className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.floor(eased * to));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to, duration]);

  const formatted =
    to >= 1_000_000 ? `${(display / 1_000_000).toFixed(1)}M`
    : to >= 1_000 ? `${(display / 1_000).toFixed(1)}K`
    : display.toString();

  return <span ref={ref} className={className}>{formatted}{suffix}</span>;
};

/** Parallax wrapper using scrollY position. */
export const Parallax = ({ children, offset = 40, className = "" }) => {
  const ref = useRef(null);
  const [y, setY] = useState(0);

  useEffect(() => {
    let raf;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2 - window.innerHeight / 2;
        setY((center / window.innerHeight) * offset);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [offset]);

  return (
    <div ref={ref} className={className} style={{ transform: `translate3d(0, ${y}px, 0)` }}>
      {children}
    </div>
  );
};

/** Stagger fade-in reveal on scroll. */
export const Reveal = ({ children, delay = 0, className = "", y = 24 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/** Waveform — animated equalizer bars. */
export const Waveform = ({ bars = 28, className = "" }) => {
  return (
    <div className={`flex items-end gap-[3px] h-10 ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="wave-bar w-[3px] bg-[#FF5E00]/80 rounded-full"
          style={{
            height: `${30 + ((i * 17) % 70)}%`,
            animationDelay: `${(i % 8) * 0.08}s`,
            animationDuration: `${1.0 + ((i * 0.07) % 0.9)}s`,
          }}
        />
      ))}
    </div>
  );
};

/** Ambient particles — drifting dots/lights for hero & final CTA. */
export const Particles = ({ count = 36, className = "" }) => {
  const items = Array.from({ length: count }).map((_, i) => ({
    i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    dx: (Math.random() - 0.5) * 240,
    dy: -120 - Math.random() * 280,
    size: 1 + Math.random() * 3,
    delay: Math.random() * 6,
    duration: 8 + Math.random() * 10,
    color: Math.random() > 0.7 ? "rgba(255,94,0,0.7)" : "rgba(243,242,238,0.5)",
  }));
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {items.map((p) => (
        <span
          key={p.i}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            borderRadius: "9999px",
            background: p.color,
            filter: "blur(0.5px)",
            animation: `drift ${p.duration}s ${p.delay}s linear infinite`,
            "--dx": `${p.dx}px`,
            "--dy": `${p.dy}px`,
          }}
        />
      ))}
    </div>
  );
};

/** Mouse-driven horizontal tilt wrapper. */
export const Tilt = ({ children, className = "" }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useTransform(y, [-50, 50], [8, -8]);
  const ry = useTransform(x, [-50, 50], [-8, 8]);

  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(e.clientX - (r.left + r.width / 2));
    y.set(e.clientY - (r.top + r.height / 2));
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
