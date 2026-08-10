import { motion } from "framer-motion";
import SectionCTA from "./SectionCTA";

export default function Story() {
  return (
    <section id="story" className="relative py-10 md:py-14">
      <div className="container-viora">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-white p-8 sm:p-12 md:p-16"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-viora-electric/10 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {/* Left — label + portfolio stack */}
            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] tracking-[0.4em] text-black/40">
                  (03)
                </span>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-black/60">
                  Our story
                </div>
              </div>

              <div className="relative mt-10 h-[280px] sm:h-[340px] md:h-[380px]">
                {[
                  {
                    src: "/portfolio/sp-solution.png",
                    label: "Sp Solutions",
                    rotate: "-6deg",
                    x: "0%",
                    y: "0%",
                    z: 2,
                  },
                  {
                    src: "/portfolio/saumyatours.png",
                    label: "Saumyaa Tours",
                    rotate: "5deg",
                    x: "22%",
                    y: "18%",
                    z: 3,
                  },
                  {
                    src: "/portfolio/maison-doree.png",
                    label: "Maison Dorée",
                    rotate: "-3deg",
                    x: "10%",
                    y: "38%",
                    z: 1,
                  },
                ].map((p, i) => (
                  <motion.div
                    key={p.src}
                    initial={{ opacity: 0, y: 30, rotate: 0 }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      rotate: parseFloat(p.rotate),
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
                    style={{
                      transform: `translate(${p.x}, ${p.y})`,
                      zIndex: p.z,
                    }}
                    className="absolute left-0 top-0 w-[68%] max-w-[300px] overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
                  >
                    <img
                      src={p.src}
                      alt={p.label}
                      className="block h-auto w-full"
                    />
                  </motion.div>
                ))}
              </div>

              <p className="mt-10 font-mono text-xs uppercase tracking-widest text-black/45">
                Founded 2026 &middot; Made in India
              </p>
            </div>

            {/* Right — narrative */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="font-display text-3xl font-medium leading-[1.15] tracking-tightest-2 text-black sm:text-4xl md:text-5xl"
              >
                We started Viora to help small businesses
                <span className="text-black/40"> get taken seriously online.</span>
              </motion.h2>

              <div className="mt-10 space-y-6 text-base leading-relaxed text-black/70 sm:text-lg">
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  Owners kept telling us the same story &mdash; they&apos;d paid an
                  agency, waited months, and ended up with a website that looked
                  fine but never brought in a single lead. Software they were told
                  to be grateful for.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  We started Viora to change that. A small team of senior
                  engineers and designers who treat every build like it&apos;s
                  paying our own bills &mdash; tied to real numbers, not vanity
                  deliverables.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  A few years in, we&apos;ve helped ambitious businesses grow
                  their revenue with software they actually understand.
                  We&apos;re still small on purpose.
                </motion.p>
              </div>

              {/* Signature row */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-black/10 pt-8"
              >
                <Fact k="3x" v="Avg. revenue lift" />
                <Fact k="98%" v="Client retention" />
                <Fact k="4.9" v="Avg. rating" />
              </motion.div>

              <SectionCTA
                variant="light"
                prompt="Sound like the partner your business has been missing?"
                primary={{ label: "Let's talk", href: "#contact" }}
                secondary={{ label: "See the plan", href: "#pricing" }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-medium text-black">{k}</div>
      <div className="mt-0.5 text-xs uppercase tracking-wider text-black/50">
        {v}
      </div>
    </div>
  );
}
