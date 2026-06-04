import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionHead } from "./Services";
import CountUp from "./fx/CountUp";
import TiltCard from "./fx/TiltCard";

const values = [
  "Senior team, no hand-offs to juniors",
  "Async-first, transparent communication",
  "Production-grade from day one",
  "Design and engineering in lockstep",
];

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-32">
      <div className="container-veyora">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHead
              index="04"
              eyebrow="About Veyora"
              title="A small studio, built for ambitious launches"
              sub="We're a tight-knit team of engineers and designers who've shipped products at startups, scale-ups, and Fortune 500 companies. Veyora exists because the best products come from small, senior teams that own the work end-to-end."
            />

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {values.map((v, i) => (
                <motion.li
                  key={v}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-white/75"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.1, type: "spring" }}
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-veyora-cyan"
                    />
                  </motion.div>
                  {v}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Visual block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <TiltCard intensity={5}>
              <div className="glass-card relative overflow-hidden p-6 sm:p-8">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-veyora-electric/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-veyora-cyan/15 blur-3xl" />

                {/* Animated corner brackets */}
                {[
                  "left-3 top-3 border-l border-t",
                  "right-3 top-3 border-r border-t",
                  "left-3 bottom-3 border-l border-b",
                  "right-3 bottom-3 border-r border-b",
                ].map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className={`absolute h-4 w-4 border-veyora-cyan/70 ${p}`}
                  />
                ))}

                <div className="relative">
                  <div className="font-mono text-xs uppercase tracking-wider text-veyora-cyan">
                    By the numbers
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10">
                    <Stat>
                      <CountUp to={2022} duration={2} />
                      <Label>Founded</Label>
                    </Stat>
                    <Stat>
                      <CountUp to={11} duration={1.6} />
                      <Label>Team members</Label>
                    </Stat>
                    <Stat>
                      <span className="text-gradient-blue">
                        $<CountUp to={8} duration={1.8} />M+
                      </span>
                      <Label>Client revenue impacted</Label>
                    </Stat>
                    <Stat>
                      <CountUp to={4.9} decimals={1} duration={2} />
                      <span className="text-veyora-cyan">★</span>
                      <Label>Avg client rating</Label>
                    </Stat>
                  </div>

                  <div className="mt-10 border-t border-white/10 pt-6">
                    <div className="text-sm leading-relaxed text-white/70">
                      &ldquo;Veyora was the only team that felt like part of
                      ours. They shipped in six weeks what our last vendor
                      couldn&apos;t in six months.&rdquo;
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-veyora-electric to-veyora-cyan shadow-glow" />
                      <div>
                        <div className="text-sm font-medium text-white">
                          Priya Mehta
                        </div>
                        <div className="text-xs text-white/50">
                          CTO, Helix Finance
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-display text-2xl font-medium tracking-tightest-1 text-gradient-blue sm:text-3xl">
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-1 text-xs font-sans uppercase tracking-wider text-white/50">
      {children}
    </div>
  );
}
