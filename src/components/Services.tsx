import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Smartphone,
  Sparkles,
  LayoutDashboard,
  Bot,
  type LucideIcon,
} from "lucide-react";
import { useRef } from "react";
import RevealText from "./fx/RevealText";
import SectionCTA from "./SectionCTA";

const services = [
  {
    n: "01",
    icon: Globe,
    title: "Websites that win customers",
    desc: "A site that shows up on Google, loads fast, and turns visitors into leads &mdash; not just a pretty brochure.",
    stat: "3x avg. leads",
  },
  {
    n: "02",
    icon: Smartphone,
    title: "Mobile apps your customers keep",
    desc: "iOS and Android apps built to earn a spot on the home screen &mdash; retention, notifications, and reviews baked in.",
    stat: "+62% retention",
  },
  {
    n: "03",
    icon: Sparkles,
    title: "Brand & UX that build trust",
    desc: "The look, feel, and flow that make first-time buyers come back &mdash; and tell their friends.",
    stat: "2x conversion",
  },
  {
    n: "04",
    icon: LayoutDashboard,
    title: "Internal tools that save hours",
    desc: "Dashboards, admin panels, and automations that free your team from spreadsheets and give you the numbers that matter.",
    stat: "-40 hrs / week",
  },
  {
    n: "05",
    icon: Bot,
    title: "AI that actually pays back",
    desc: "Support bots, lead scoring, and workflow automations &mdash; picked for real ROI, not the demo.",
    stat: "6-week ROI",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-12 md:py-16">
      <div className="container-viora">
        <SectionHead
          index="02"
          eyebrow="What we do"
          title="Five ways we help your business grow."
          sub="Every engagement is tied to a business outcome &mdash; more customers, less busywork, or hours saved. Delivered by senior people, in-house."
        />

        <div className="mt-16 border-y border-white/10">
          {services.map((s, i) => (
            <ServiceRow key={s.n} service={s} index={i} />
          ))}
        </div>

        <SectionCTA
          prompt="Not sure which one your business needs? Tell us the outcome — we'll point you at the fix."
          primary={{ label: "Book a growth call", href: "#contact" }}
          secondary={{ label: "See the plan", href: "#pricing" }}
        />
      </div>
    </section>
  );
}

type Service = {
  n: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  stat: string;
};

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const rowRef = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 120, damping: 20, mass: 0.4 });
  const glowX = useTransform(smx, (v) => `${v}px`);
  const glowY = useTransform(smy, (v) => `${v}px`);

  const Icon = service.icon;

  return (
    <motion.a
      ref={rowRef}
      href="#contact"
      data-cursor="hover"
      initial="initial"
      whileInView="enter"
      whileHover="hover"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        initial: { opacity: 0, y: 24 },
        enter: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      onMouseMove={(e) => {
        const rect = rowRef.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      className="group relative block overflow-hidden border-b border-white/10 last:border-b-0"
    >
      {/* Cursor-follow soft glow */}
      <motion.div
        aria-hidden
        style={{
          background: `radial-gradient(240px circle at ${glowX.get()} ${glowY.get()}, rgba(45,142,255,0.18), transparent 70%)`,
          left: glowX,
          top: glowY,
        }}
        variants={{
          initial: { opacity: 0 },
          hover: { opacity: 1 },
        }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-[280px] w-[280px] rounded-full"
      />

      {/* Background sweep */}
      <motion.div
        aria-hidden
        variants={{
          initial: { scaleX: 0, originX: 0 },
          hover: { scaleX: 1 },
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.03] via-white/[0.015] to-transparent"
      />

      {/* Left accent bar */}
      <motion.div
        aria-hidden
        variants={{
          initial: { scaleY: 0, originY: 0.5 },
          hover: { scaleY: 1 },
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-0 top-1/2 h-[70%] w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-viora-cyan via-viora-electric to-viora-azure shadow-[0_0_18px_rgba(45,142,255,0.7)]"
      />

      <div className="relative grid items-center gap-6 px-1 py-8 sm:grid-cols-[auto_auto_1fr_auto] sm:gap-8 sm:py-10 sm:pl-6">
        {/* Number */}
        <motion.div
          variants={{
            initial: { scale: 1, color: "rgba(255,255,255,0.4)" },
            hover: { scale: 1.15, color: "rgba(255,255,255,1)" },
          }}
          transition={{ type: "spring", stiffness: 250, damping: 18 }}
          className="origin-left font-mono text-sm tracking-widest"
        >
          {service.n}
        </motion.div>

        {/* Icon badge */}
        <motion.div
          variants={{
            initial: {
              rotate: -8,
              scale: 0.9,
              backgroundColor: "rgba(255,255,255,0.03)",
              borderColor: "rgba(255,255,255,0.08)",
            },
            hover: {
              rotate: 0,
              scale: 1,
              backgroundColor: "rgba(45,142,255,0.12)",
              borderColor: "rgba(45,142,255,0.5)",
            },
          }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className="hidden h-12 w-12 items-center justify-center rounded-xl border sm:inline-flex"
        >
          <motion.div
            variants={{
              initial: { rotate: 0, color: "rgba(255,255,255,0.5)" },
              hover: { rotate: 12, color: "rgba(91,184,255,1)" },
            }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
          >
            <Icon size={20} />
          </motion.div>
        </motion.div>

        {/* Title + desc */}
        <div className="min-w-0">
          <motion.h3
            variants={{
              initial: { x: 0 },
              hover: { x: 6 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative inline-block font-display text-2xl font-medium tracking-tight text-white sm:text-3xl md:text-4xl"
          >
            {service.title}
            {/* Underline draw */}
            <motion.span
              aria-hidden
              variants={{
                initial: { scaleX: 0, originX: 0 },
                hover: { scaleX: 1 },
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-viora-cyan via-viora-electric to-transparent"
            />
          </motion.h3>
          <motion.p
            variants={{
              initial: { x: 0, color: "rgba(255,255,255,0.55)" },
              hover: { x: 6, color: "rgba(255,255,255,0.75)" },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
            dangerouslySetInnerHTML={{ __html: service.desc }}
          />

          {/* Stat pill — appears on hover */}
          <motion.div
            variants={{
              initial: { opacity: 0, y: 6, height: 0, marginTop: 0 },
              hover: { opacity: 1, y: 0, height: "auto", marginTop: 12 },
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-viora-electric/40 bg-viora-electric/10 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-viora-cyan">
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block h-1.5 w-1.5 rounded-full bg-viora-cyan"
              />
              {service.stat}
            </span>
          </motion.div>
        </div>

        {/* Arrow */}
        <motion.div
          variants={{
            initial: { x: 0, y: 0, rotate: 0, color: "rgba(255,255,255,0.3)" },
            hover: { x: 6, y: -6, rotate: 8, color: "rgba(255,255,255,1)" },
          }}
          transition={{ type: "spring", stiffness: 250, damping: 18 }}
          className="hidden sm:block"
        >
          <ArrowUpRight size={22} />
        </motion.div>
      </div>
    </motion.a>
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
        className={`mt-6 max-w-3xl font-display text-3xl font-medium tracking-tightest-2 text-white sm:text-4xl md:text-5xl ${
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
        className={`mt-5 max-w-2xl text-base leading-relaxed text-white/55 ${
          center ? "mx-auto" : ""
        }`}
      >
        {sub}
      </motion.p>
    </div>
  );
}
