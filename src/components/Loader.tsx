import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const duration = 1700;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[200] flex items-end overflow-hidden bg-veyora-deep"
        >
          {/* Curtain reveal */}
          <motion.div
            initial={{ y: 0 }}
            animate={done ? { y: "-100%" } : { y: 0 }}
            transition={{ duration: 1, ease: [0.86, 0, 0.07, 1] }}
            className="absolute inset-0"
          >
            {/* Scanning line */}
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: "100%" }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-x-0 h-32 bg-gradient-to-b from-transparent via-veyora-electric/15 to-transparent"
            />

            {/* Diagonal accents */}
            <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rotate-[25deg] bg-gradient-to-r from-veyora-electric/30 to-transparent blur-3xl" />
            <div className="absolute -right-40 -bottom-40 h-[600px] w-[600px] -rotate-[25deg] bg-gradient-to-l from-veyora-electric/30 to-transparent blur-3xl" />

            {/* Centered crystal + wordmark */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.img
                src="/logo.svg"
                alt=""
                initial={{ opacity: 0, scale: 0.7, rotateY: -40 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-20 w-auto drop-shadow-[0_0_40px_rgba(45,142,255,0.7)] sm:h-24"
              />
              <motion.div
                initial={{ opacity: 0, letterSpacing: "0.05em" }}
                animate={{ opacity: 1, letterSpacing: "0.55em" }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="mt-6 pl-[0.55em] font-display text-xl font-medium text-white"
              >
                VEYORA
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="mt-3 font-serif text-sm italic text-veyora-cyan/70"
              >
                infotech
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom bar */}
          <div className="relative z-10 w-full px-5 pb-6 md:px-10 md:pb-10">
            <div className="flex items-end justify-between">
              <div className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-white/40 sm:block">
                <span className="text-veyora-cyan">●</span> Initializing
                interface
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 sm:hidden">
                <span className="text-veyora-cyan">●</span> Init
              </div>
              <div className="font-display text-4xl font-medium tabular-nums tracking-tightest-2 text-white sm:text-5xl md:text-7xl">
                {progress.toString().padStart(3, "0")}
                <span className="font-serif italic text-veyora-cyan">%</span>
              </div>
            </div>
            <div className="mt-4 h-px w-full overflow-hidden bg-white/[0.06]">
              <motion.div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-veyora-azure via-veyora-electric to-veyora-cyan"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
