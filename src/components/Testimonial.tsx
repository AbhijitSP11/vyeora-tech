import { motion } from "framer-motion";
import { Quote, TrendingUp, Clock, Users } from "lucide-react";

const wins = [
  {
    icon: TrendingUp,
    stat: "+218%",
    label: "Qualified leads in 90 days",
    who: "Northwind Health",
  },
  {
    icon: Users,
    stat: "3.4x",
    label: "Trial-to-paid conversion",
    who: "Glide AI",
  },
  {
    icon: Clock,
    stat: "-62%",
    label: "Support hours per week",
    who: "Atlas Logistics",
  },
];

export default function Testimonial() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="container-viora">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-white p-8 sm:p-12 md:p-16"
        >
          {/* Soft accent */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-viora-electric/10 blur-3xl" />

          <div className="relative grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            {/* Left — big pull quote */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-black/60">
                <Quote size={12} className="text-black/50" />
                What clients say
              </div>

              <blockquote className="mt-8 font-display text-2xl font-medium leading-[1.25] tracking-tight text-black sm:text-3xl md:text-4xl">
                <span className="font-serif italic text-black/40">&ldquo;</span>
                Six weeks after launch, we were closing deals the old site
                couldn&rsquo;t. Viora didn&rsquo;t just rebuild our web
                presence &mdash; they gave our business a way to grow that
                actually holds up.
                <span className="font-serif italic text-black/40">&rdquo;</span>
              </blockquote>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-neutral-800 to-neutral-500 font-display text-base font-medium text-white">
                  PM
                </div>
                <div>
                  <div className="text-sm font-medium text-black">
                    Priya Mehta
                  </div>
                  <div className="text-xs text-black/55">
                    CTO, Helix Finance &middot; Series B fintech
                  </div>
                </div>
              </div>
            </div>

            {/* Right — mini wins */}
            <div className="grid gap-3">
              <div className="mb-1 flex items-center gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-black/40">
                  Recent wins
                </span>
                <div className="h-px flex-1 bg-black/10" />
              </div>

              {wins.map((w, i) => (
                <motion.div
                  key={w.who}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-center gap-5 rounded-2xl border border-black/10 bg-white p-4 transition-all hover:border-black/25 hover:bg-black/[0.02] sm:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black text-white">
                    <w.icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <div className="font-display text-2xl font-medium tracking-tight text-black">
                        {w.stat}
                      </div>
                      <div className="truncate text-sm text-black/70">
                        {w.label}
                      </div>
                    </div>
                    <div className="mt-0.5 text-xs uppercase tracking-widest text-black/40">
                      {w.who}
                    </div>
                  </div>
                </motion.div>
              ))}

              <a
                href="#portfolio"
                data-cursor="hover"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-black/60 underline underline-offset-4 hover:text-black"
              >
                See all client results &rarr;
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
