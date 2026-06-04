import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./Services";
import TiltCard from "./fx/TiltCard";
import ScrambleText from "./fx/ScrambleText";

type Project = {
  name: string;
  category: string;
  blurb: string;
  tags: string[];
  accent: string;
  shape: "wave" | "grid" | "orb" | "rings" | "shards" | "stack";
  year: string;
};

const projects: Project[] = [
  {
    name: "Helix Finance",
    category: "Fintech · SaaS Platform",
    blurb:
      "Real-time treasury and forecasting dashboard for a Series-B fintech. We rebuilt the analytics layer and shipped a new design system.",
    tags: ["Next.js", "Postgres", "D3"],
    accent: "from-veyora-azure to-veyora-cyan",
    shape: "wave",
    year: "2025",
  },
  {
    name: "Northwind Health",
    category: "Healthcare · Mobile App",
    blurb:
      "HIPAA-compliant patient portal and provider app. Native modules for biometric auth, encrypted messaging, and care plans.",
    tags: ["React Native", "AWS", "HIPAA"],
    accent: "from-veyora-electric to-veyora-glow",
    shape: "grid",
    year: "2025",
  },
  {
    name: "Atlas Logistics",
    category: "Logistics · Internal Tools",
    blurb:
      "Routing and dispatch console used by 400+ operators. Cut average dispatch time by 38% and onboarding time by half.",
    tags: ["React", "Mapbox", "GraphQL"],
    accent: "from-veyora-cyan to-veyora-ice",
    shape: "rings",
    year: "2024",
  },
  {
    name: "Ember Studio",
    category: "Creative · Marketing Site",
    blurb:
      "Award-shortlisted marketing site for an experimental film studio. WebGL-driven storytelling and CMS-backed content.",
    tags: ["Astro", "Three.js", "Sanity"],
    accent: "from-veyora-glow to-veyora-azure",
    shape: "orb",
    year: "2024",
  },
  {
    name: "Verda Climate",
    category: "Climate · Data Platform",
    blurb:
      "Carbon accounting platform with ML-powered emission factor matching across 30k+ supplier SKUs.",
    tags: ["Python", "FastAPI", "ClickHouse"],
    accent: "from-veyora-azure to-veyora-electric",
    shape: "shards",
    year: "2024",
  },
  {
    name: "Glide AI",
    category: "AI · Agentic Workflows",
    blurb:
      "Multi-agent orchestration product for sales teams. Tooling, eval harness, and human-in-the-loop UI from zero to launch.",
    tags: ["LangGraph", "OpenAI", "tRPC"],
    accent: "from-veyora-electric to-veyora-cyan",
    shape: "stack",
    year: "2025",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-20 md:py-32">
      <div className="container-veyora">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead
            index="03"
            eyebrow="Selected work"
            title="Products we've helped launch and scale"
            sub="A glimpse of recent engagements — from solo founders to Series-B teams. Names and screenshots used with permission."
          />
          <a
            href="#contact"
            data-cursor="hover"
            className="hidden shrink-0 items-center gap-2 text-sm text-veyora-cyan hover:text-white md:inline-flex"
          >
            Want to be next?
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: "easeOut" }}
              data-cursor="view"
            >
              <TiltCard intensity={5}>
                <article className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] transition-all duration-500">
                  {/* Visual */}
                  <div className="relative aspect-[5/3] overflow-hidden">
                    {/* Clip-path reveal mask */}
                    <motion.div
                      initial={{ clipPath: "inset(100% 0 0 0)" }}
                      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: i * 0.08,
                        ease: [0.65, 0, 0.35, 1],
                      }}
                      className="absolute inset-0"
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-30 transition-opacity duration-500 group-hover:opacity-60`}
                      />
                      <ProjectShape shape={p.shape} />
                      <div className="absolute inset-0 bg-gradient-to-t from-veyora-deep via-veyora-deep/30 to-transparent" />
                    </motion.div>

                    {/* Year badge */}
                    <div className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-veyora-deep/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/70 backdrop-blur">
                      {p.year}
                    </div>

                    {/* Hover scan line */}
                    <motion.div
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      className="absolute inset-y-0 w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    />
                  </div>

                  {/* Body */}
                  <div className="relative p-5 sm:p-6">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-veyora-cyan">
                      {p.category}
                    </div>
                    <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-xl font-medium tracking-tight text-white">
                      <ScrambleText text={p.name} triggerOnHover />
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-veyora-cyan"
                      />
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      {p.blurb}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-mono text-white/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover glow */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-veyora-electric/0 transition-all duration-500 group-hover:ring-veyora-electric/40" />
                </article>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectShape({ shape }: { shape: Project["shape"] }) {
  const common =
    "absolute inset-0 flex items-center justify-center text-veyora-cyan/80";

  if (shape === "wave") {
    return (
      <div className={common}>
        <svg viewBox="0 0 200 120" className="h-3/4 w-3/4 opacity-80">
          {[0, 1, 2, 3].map((i) => (
            <motion.path
              key={i}
              d={`M0 ${60 + i * 5} Q 50 ${20 + i * 5} 100 ${60 + i * 5} T 200 ${60 + i * 5}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 - i * 0.1 }}
              transition={{ duration: 1.4, delay: i * 0.15 }}
              viewport={{ once: true }}
            />
          ))}
        </svg>
      </div>
    );
  }
  if (shape === "grid") {
    return (
      <div className={common}>
        <div className="grid h-3/4 w-3/4 grid-cols-6 gap-2">
          {Array.from({ length: 36 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: Math.random() * 0.7 + 0.1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.015, duration: 0.4 }}
              className="aspect-square rounded-sm bg-veyora-cyan/60"
            />
          ))}
        </div>
      </div>
    );
  }
  if (shape === "orb") {
    return (
      <div className={common}>
        <div className="relative h-40 w-40">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-gradient-to-br from-veyora-cyan to-veyora-azure opacity-80 blur-md"
          />
          <div className="absolute inset-2 rounded-full border border-veyora-cyan/40" />
          <div className="absolute inset-6 rounded-full border border-veyora-cyan/60" />
          <div className="absolute inset-10 rounded-full bg-white/80 blur-sm" />
        </div>
      </div>
    );
  }
  if (shape === "rings") {
    return (
      <div className={common}>
        <div className="relative h-44 w-44">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360 }}
              transition={{
                duration: 14 + i * 6,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-veyora-cyan/40"
              style={{ inset: `${i * 14}px` }}
            />
          ))}
          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-veyora-cyan shadow-[0_0_20px_rgba(91,184,255,0.8)]" />
        </div>
      </div>
    );
  }
  if (shape === "shards") {
    return (
      <div className={common}>
        <svg viewBox="0 0 200 120" className="h-3/4 w-3/4">
          {[40, 80, 120, 160].map((x, i) => (
            <motion.polygon
              key={x}
              points={`${x},20 ${x + 10},90 ${x - 10},90`}
              fill="currentColor"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 0.6 - i * 0.1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            />
          ))}
        </svg>
      </div>
    );
  }
  return (
    <div className={common}>
      <div className="flex flex-col gap-2">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 0.7 - i * 0.1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="h-3 rounded-full bg-gradient-to-r from-veyora-cyan to-veyora-azure"
            style={{ width: `${180 - i * 25}px` }}
          />
        ))}
      </div>
    </div>
  );
}
