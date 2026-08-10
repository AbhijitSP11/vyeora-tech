import { motion } from "framer-motion";
import { ArrowRight, Calendar, Zap } from "lucide-react";
import Magnetic from "./fx/Magnetic";
import CountUp from "./fx/CountUp";

export default function USPBand() {
  return (
    <section className="relative py-10 md:py-14">
      <div className="container-viora">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-viora-electric/30 bg-gradient-to-br from-viora-ink/60 via-viora-surface to-viora-deep p-6 sm:p-10 md:p-14"
        >
          <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-viora-electric/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-viora-cyan/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-40 grid-bg" />

          <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr_auto] md:gap-12">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative flex flex-col items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full bg-viora-electric/20 blur-2xl" />
              <div className="relative font-display text-[6rem] font-medium leading-none tracking-tightest-2 text-gradient-blue sm:text-[7rem] md:text-[8rem]">
                <CountUp to={48} duration={1.6} />
              </div>
              <div className="relative -mt-2 font-mono text-[11px] uppercase tracking-[0.4em] text-viora-cyan">
                Hours
              </div>
            </motion.div>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-viora-electric/40 bg-viora-electric/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-viora-cyan">
                <Zap size={12} /> Our promise
              </div>

              <h2 className="mt-5 font-display text-3xl font-medium leading-[1.1] tracking-tightest-2 text-white sm:text-4xl md:text-5xl">
                Book a{" "}
                <span className="font-serif italic font-normal text-gradient-blue tracking-tight">
                  30-min demo
                </span>{" "}
                &mdash; get a growth-ready website{" "}
                <span className="font-serif italic font-normal text-white/60 tracking-tight">
                  draft in 48 hours.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
                A real, clickable draft built around your business &mdash;
                copy, layout, and calls-to-action tuned to convert. No
                templates, no fluff, no obligation.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <Magnetic strength={0.4}>
                <a
                  href="#contact"
                  data-cursor="hover"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-all hover:-translate-y-0.5 hover:bg-white/90"
                >
                  <Calendar size={16} />
                  Book the demo
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Magnetic>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                Free · No obligation
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
