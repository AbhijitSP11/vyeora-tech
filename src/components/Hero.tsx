import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Magnetic from "./fx/Magnetic";
import CountUp from "./fx/CountUp";
import ScrambleText from "./fx/ScrambleText";
import RevealText from "./fx/RevealText";

const stats = [
  { n: 40, suffix: "+", label: "Projects delivered" },
  { n: 20, suffix: "+", label: "Happy clients" },
  { n: 12, suffix: "", label: "Countries served" },
  { n: 98, suffix: "%", label: "Retention rate" },
];

export default function Hero() {
  // Cursor-reactive parallax for the crystal
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const smy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });
  const cx = useTransform(smx, [-1, 1], [-30, 30]);
  const cy = useTransform(smy, [-1, 1], [-20, 20]);
  const rotY = useTransform(smx, [-1, 1], [-12, 12]);
  const rotX = useTransform(smy, [-1, 1], [10, -10]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section id="top" className="relative pt-28 pb-20 md:pt-44 md:pb-32">
      {/* Animated mesh background lines */}
      <MeshGrid />

      <div className="container-veyora relative">
        {/* Section index — Awwwards style */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute -top-4 right-0 hidden font-mono text-xs uppercase tracking-[0.4em] text-white/30 md:block"
        >
          [ 01 — Hero ]
        </motion.div>

        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          {/* Left — copy */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="section-eyebrow"
            >
              <Sparkles size={12} className="text-veyora-cyan animate-pulse-slow" />
              <ScrambleText text="Freelance Studio · Available for Q3" speed={30} />
            </motion.div>

            <h1 className="mt-6 font-display text-[2.5rem] font-medium leading-[1.05] tracking-tightest-2 sm:text-5xl md:text-6xl lg:text-[5.25rem]">
              <RevealText text="Engineering" className="block" />
              <span className="block">
                <span className="relative inline-block">
                  <RevealText
                    text="powerful"
                    className="font-serif italic font-normal text-gradient-blue tracking-tight"
                    delay={0.15}
                  />
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      delay: 1.3,
                      duration: 0.9,
                      ease: [0.65, 0, 0.35, 1],
                    }}
                    className="absolute -bottom-2 left-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-veyora-electric to-transparent"
                  />
                </span>{" "}
                <RevealText text="digital" delay={0.25} />
              </span>
              <span className="block">
                <RevealText text="products for" delay={0.35} />{" "}
                <RevealText
                  text="ambitious teams."
                  className="font-serif italic font-normal text-gradient tracking-tight"
                  delay={0.45}
                />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
            >
              Veyora Infotech is a boutique tech studio shipping web, mobile, and
              cloud products for founders and growing companies — from idea to
              launch, with design that&apos;s as sharp as the code.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.4}>
                <a
                  href="#contact"
                  data-cursor="hover"
                  className="btn-primary group"
                >
                  Start a project
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <a href="#portfolio" data-cursor="hover" className="btn-ghost">
                  View our work
                </a>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-8 sm:grid-cols-4 md:mt-16"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-medium tracking-tightest-1 text-gradient-blue sm:text-3xl">
                    <CountUp to={s.n} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-white/50 sm:text-xs">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — animated logo podium with parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="relative mx-auto h-[360px] w-full max-w-[480px] sm:h-[460px] lg:h-[600px]"
            style={{ perspective: 1200 }}
          >
            {/* Orbit rings */}
            {[1, 1.4, 1.85].map((s, i) => (
              <motion.div
                key={i}
                animate={{ rotate: i % 2 ? -360 : 360 }}
                transition={{
                  duration: 40 + i * 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  scale: s,
                  borderImage:
                    "linear-gradient(90deg, rgba(45,142,255,0.0), rgba(91,184,255,0.5), rgba(45,142,255,0.0)) 1",
                }}
                className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-veyora-electric/20"
              />
            ))}

            {/* Conic rays */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-hero-rays opacity-60"
            />

            {/* Glow */}
            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-veyora-electric/30 blur-[100px]" />

            {/* Floating crystal */}
            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{
                x: cx,
                y: cy,
                rotateY: rotY,
                rotateX: rotX,
                transformStyle: "preserve-3d",
              }}
              className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2"
            >
              <img
                src="/logo.svg"
                alt="Veyora crystal mark"
                className="h-52 w-auto drop-shadow-[0_0_60px_rgba(45,142,255,0.7)] sm:h-72"
              />
            </motion.div>

            {/* Podium */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-10">
              <div className="relative h-20 w-60 sm:h-24 sm:w-80">
                <div className="absolute inset-x-0 bottom-0 h-20 rounded-[50%] border border-veyora-electric/30 bg-gradient-to-b from-veyora-ink/80 to-veyora-deep shadow-inner-glow" />
                <div className="absolute inset-x-8 bottom-4 h-16 rounded-[50%] border border-veyora-electric/40 bg-gradient-to-b from-veyora-azure/30 to-transparent" />
                <div className="absolute inset-x-16 bottom-8 h-10 rounded-[50%] bg-veyora-electric/40 blur-2xl" />
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 1,
                      ease: "easeOut",
                    }}
                    className="absolute inset-x-4 bottom-0 h-20 rounded-[50%] border border-veyora-cyan/60"
                  />
                ))}
              </div>
            </div>

            {/* Floating sparkles */}
            {[
              { top: "8%", left: "16%", delay: 0 },
              { top: "18%", right: "10%", delay: 0.8 },
              { top: "44%", left: "5%", delay: 1.4 },
              { top: "58%", right: "14%", delay: 2 },
              { top: "30%", right: "30%", delay: 2.6 },
            ].map((p, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.6, 1.3, 0.6] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "easeInOut",
                }}
                style={p as React.CSSProperties}
                className="absolute h-1.5 w-1.5 rounded-full bg-veyora-cyan shadow-[0_0_12px_rgba(91,184,255,0.95)]"
              />
            ))}

            {/* Floating tech labels */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-2 top-8 hidden rounded-full border border-veyora-electric/30 bg-veyora-bg/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-veyora-cyan backdrop-blur md:block"
            >
              ◇ Engineering
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-2 top-1/3 hidden rounded-full border border-veyora-electric/30 bg-veyora-bg/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-veyora-cyan backdrop-blur md:block"
            >
              ◆ Design
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-32 left-4 hidden rounded-full border border-veyora-electric/30 bg-veyora-bg/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-veyora-cyan backdrop-blur md:block"
            >
              ◈ Cloud
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/40"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="h-6 w-px bg-gradient-to-b from-veyora-cyan to-transparent"
        />
      </motion.div>
    </section>
  );
}

function MeshGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="meshFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(45,142,255,0.5)" />
            <stop offset="100%" stopColor="rgba(45,142,255,0)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }).map((_, i) => {
          const y = (i / 14) * 800;
          return (
            <motion.path
              key={`h${i}`}
              d={`M0 ${y} Q 300 ${y - 30} 600 ${y} T 1200 ${y}`}
              fill="none"
              stroke="url(#meshFade)"
              strokeWidth="0.8"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 2.5, delay: i * 0.07 }}
            />
          );
        })}
      </svg>
    </div>
  );
}
