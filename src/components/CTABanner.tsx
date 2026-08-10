import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Magnetic from "./fx/Magnetic";

export default function CTABanner() {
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
          {/* Soft accent glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-viora-electric/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-viora-electric/10 blur-3xl" />

          <div className="relative grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-black/60">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Booking Q3 growth partners
              </div>

              <h2 className="mt-6 font-display text-3xl font-medium leading-[1.1] tracking-tightest-2 text-black sm:text-4xl md:text-5xl lg:text-6xl">
                Ready to grow?{" "}
                <span className="font-serif italic font-normal text-black/50">
                  Let&rsquo;s talk.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-black/60 sm:text-lg">
                A 30-minute call, no slides, no pitch. Tell us what your
                business needs to grow &mdash; we&rsquo;ll tell you honestly
                whether we&rsquo;re the right team for it.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:flex-col md:items-end">
              <Magnetic strength={0.3}>
                <a
                  href="#contact"
                  data-cursor="hover"
                  className="group inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-black/85"
                >
                  <Calendar size={16} />
                  Book a growth call
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Magnetic>
              <a
                href="#pricing"
                data-cursor="hover"
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-6 py-3.5 text-sm font-medium text-black transition-all hover:border-black/30 hover:bg-black/[0.03]"
              >
                See the plan
                <ArrowRight
                  size={14}
                  className="opacity-60"
                />
              </a>
            </div>
          </div>

          {/* Bottom meta row */}
          <div className="relative mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-black/10 pt-6 text-xs text-black/50">
            <span className="font-mono uppercase tracking-widest">
              Replies within 1 business day
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-black/20 sm:block" />
            <span className="font-mono uppercase tracking-widest">
              Website draft in 48 hours
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-black/20 sm:block" />
            <a
              href="mailto:team@viora-tech.com"
              className="font-mono uppercase tracking-widest underline underline-offset-4 hover:text-black"
            >
              team@viora-tech.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
