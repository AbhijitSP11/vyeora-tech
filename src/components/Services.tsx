import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Cloud,
  Palette,
  Cpu,
  LineChart,
  ArrowUpRight,
} from "lucide-react";
import TiltCard from "./fx/TiltCard";
import RevealText from "./fx/RevealText";
import ScrambleText from "./fx/ScrambleText";

const services = [
  {
    icon: Code2,
    title: "Web Engineering",
    desc: "Modern web apps with React, Next.js and TypeScript — built to scale, ship fast, and feel premium.",
    tags: ["React", "Next.js", "Node"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Cross-platform native experiences with React Native and Flutter, calibrated for performance.",
    tags: ["React Native", "Flutter", "iOS"],
  },
  {
    icon: Palette,
    title: "Product Design",
    desc: "Brand-driven UI/UX. Figma systems, prototypes, and interfaces that convert and delight.",
    tags: ["Figma", "Design Systems", "UX"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "AWS, GCP, and serverless architectures. CI/CD pipelines, IaC, and rock-solid deployments.",
    tags: ["AWS", "Docker", "K8s"],
  },
  {
    icon: Cpu,
    title: "AI Integrations",
    desc: "LLMs, RAG pipelines, and AI-native features wired into your stack — from copilots to agents.",
    tags: ["OpenAI", "LangChain", "RAG"],
  },
  {
    icon: LineChart,
    title: "Growth Engineering",
    desc: "Analytics, A/B testing, and conversion-focused builds that turn product into revenue.",
    tags: ["GA4", "Segment", "CRO"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-20 md:py-32">
      <div className="container-veyora">
        <SectionHead
          index="02"
          eyebrow="What we do"
          title="A full-stack studio for shipping serious products"
          sub="From a back-of-napkin idea to a production system. We pair design thinking with engineering rigor — six core capabilities, one accountable team."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              data-cursor="hover"
            >
              <TiltCard className="h-full" intensity={6}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 transition-all duration-500 hover:bg-white/[0.05] sm:p-7">
                  {/* Hover sheen */}
                  <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-veyora-electric/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Gradient hover bg */}
                  <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-veyora-electric/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Service number */}
                  <div className="absolute right-6 top-6 font-mono text-[11px] tracking-widest text-white/30">
                    /{(i + 1).toString().padStart(2, "0")}
                  </div>

                  <div className="relative">
                    <motion.div
                      whileHover={{ rotate: 6, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-veyora-electric/30 bg-veyora-electric/10 text-veyora-cyan shadow-inner-glow"
                    >
                      <s.icon size={22} />
                    </motion.div>

                    <h3 className="mt-6 font-display text-xl font-medium tracking-tight text-white">
                      <ScrambleText text={s.title} triggerOnHover />
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      {s.desc}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-mono text-white/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Bottom arrow */}
                    <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-white/40">
                        Learn more
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-veyora-cyan"
                      />
                    </div>
                  </div>

                  {/* Hover ring */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-veyora-electric/0 transition-all duration-500 group-hover:ring-veyora-electric/40" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  sub,
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  sub: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "text-center" : ""}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}
      >
        {index && (
          <span className="font-mono text-[11px] tracking-[0.4em] text-white/30">
            ({index})
          </span>
        )}
        <div className="section-eyebrow">{eyebrow}</div>
      </motion.div>
      <h2
        className={`mt-5 max-w-3xl font-display text-3xl font-medium tracking-tightest-2 text-white sm:text-4xl md:text-5xl lg:text-6xl ${
          center ? "mx-auto" : ""
        }`}
      >
        <RevealText text={title} />
      </h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className={`mt-5 max-w-2xl text-base leading-relaxed text-white/60 ${
          center ? "mx-auto" : ""
        }`}
      >
        {sub}
      </motion.p>
    </div>
  );
}
