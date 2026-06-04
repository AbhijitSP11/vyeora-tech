import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHead } from "./Services";

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We start with a deep-dive workshop — your goals, constraints, users, and success metrics. Output: a one-page strategy doc and a sharp scope.",
  },
  {
    n: "02",
    title: "Design",
    body: "Brand-led product design in Figma. Wireframes, prototypes, and a tight design system you'll keep using long after we're done.",
  },
  {
    n: "03",
    title: "Build",
    body: "Two-week sprints, demo every Friday. Code review, CI/CD, automated tests, and a Linear board you can poke at any time.",
  },
  {
    n: "04",
    title: "Launch",
    body: "Soft launch with monitoring and feedback loops. We stay through the post-launch sprint to nail down rough edges and onboard your team.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  return (
    <section id="process" className="relative py-20 md:py-32">
      <div className="container-veyora">
        <SectionHead
          index="05"
          eyebrow="How we work"
          title="A clear, four-phase process"
          sub="No black boxes. You see the work as it happens — from kickoff to launch."
          align="center"
        />

        <div ref={ref} className="relative mt-20">
          {/* Animated connector — desktop */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 lg:block">
            <div className="absolute inset-0 bg-gradient-to-b from-veyora-electric/10 via-veyora-electric/10 to-veyora-electric/10" />
            <motion.div
              style={{ scaleY: lineScale, originY: 0 }}
              className="absolute inset-0 bg-gradient-to-b from-veyora-electric via-veyora-cyan to-veyora-electric shadow-[0_0_10px_rgba(45,142,255,0.7)]"
            />
          </div>

          {/* Mobile vertical line */}
          <div className="absolute left-5 top-0 h-full w-px sm:left-6 lg:hidden">
            <div className="absolute inset-0 bg-veyora-electric/10" />
            <motion.div
              style={{ scaleY: lineScale, originY: 0 }}
              className="absolute inset-0 bg-gradient-to-b from-veyora-electric to-veyora-cyan"
            />
          </div>

          <div className="space-y-10 lg:space-y-24">
            {steps.map((s, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid pl-12 sm:pl-16 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                >
                  <div
                    className={`${
                      left ? "lg:pr-12 lg:text-right" : "lg:order-2 lg:pl-12"
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 transition-all duration-500 hover:border-veyora-electric/30 sm:p-8">
                      {/* Hover gradient */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-veyora-electric/[0.06] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="relative">
                        <div className="flex items-center gap-3">
                          <div className="font-mono text-xs uppercase tracking-[0.3em] text-veyora-cyan">
                            Phase {s.n}
                          </div>
                          <div className="h-px flex-1 bg-gradient-to-r from-veyora-cyan/40 to-transparent" />
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
                          {s.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/65">
                          {s.body}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Node — desktop */}
                  <div className="absolute left-1/2 top-10 hidden -translate-x-1/2 lg:block">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.1 + 0.3,
                        type: "spring",
                        stiffness: 200,
                      }}
                      className="relative"
                    >
                      <div className="absolute inset-0 -m-3 animate-pulse-slow rounded-full bg-veyora-electric/30 blur-md" />
                      <div className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-veyora-cyan bg-veyora-deep shadow-glow">
                        <div className="h-1.5 w-1.5 rounded-full bg-veyora-cyan" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Node — mobile */}
                  <div className="absolute left-5 top-10 -translate-x-1/2 sm:left-6 lg:hidden">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.1 + 0.3,
                        type: "spring",
                      }}
                      className="relative"
                    >
                      <div className="absolute inset-0 -m-2 animate-pulse-slow rounded-full bg-veyora-electric/30 blur-md" />
                      <div className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-veyora-cyan bg-veyora-deep shadow-glow">
                        <div className="h-1 w-1 rounded-full bg-veyora-cyan" />
                      </div>
                    </motion.div>
                  </div>

                  {!left ? null : <div className="hidden lg:block" />}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
