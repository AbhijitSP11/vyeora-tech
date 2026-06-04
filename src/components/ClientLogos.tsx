import { motion } from "framer-motion";
import Marquee from "./fx/Marquee";

const clients = [
  "Helix",
  "Northwind",
  "Atlas",
  "Ember Studio",
  "Verda",
  "Glide AI",
  "Stratus",
  "Nimbus Labs",
  "Orbital",
  "Lyra",
  "Caelum",
];

export default function ClientLogos() {
  return (
    <section className="relative py-16">
      <div className="container-veyora">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center justify-center gap-3 text-center"
        >
          <span className="h-px w-12 bg-veyora-electric/40" />
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-white/40">
            Trusted by ambitious teams
          </span>
          <span className="h-px w-12 bg-veyora-electric/40" />
        </motion.div>
      </div>

      <div className="relative">
        {/* Edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-veyora-bg to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-veyora-bg to-transparent" />

        <Marquee speed={45}>
          {clients.map((c, i) => (
            <div
              key={i}
              className="group flex shrink-0 items-center gap-3 px-2"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-veyora-electric/60 transition-all duration-300 group-hover:bg-veyora-cyan group-hover:shadow-[0_0_12px_rgba(91,184,255,0.9)]" />
              <span className="font-display text-lg font-normal uppercase tracking-[0.22em] text-white/40 transition-colors duration-300 group-hover:text-white sm:text-2xl md:text-3xl">
                {c}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
