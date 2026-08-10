import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./Services";
import TiltCard from "./fx/TiltCard";
import ScrambleText from "./fx/ScrambleText";
import SectionCTA from "./SectionCTA";

type Project = {
  name: string;
  category: string;
  blurb: string;
  tags: string[];
  image: string;
  url: string;
  year: string;
};

const projects: Project[] = [
  {
    name: "Saumya Tours",
    category: "Travel & Tourism · Website",
    blurb:
      "A full booking-first site for a travel agency — tour packages, itineraries, and inquiry flow tuned to convert casual browsers into real bookings.",
    tags: ["Website", "Bookings", "SEO"],
    image: "/portfolio/saumyatours.png",
    url: "https://saumyaatours.com/",
    year: "2025",
  },
  {
    name: "Maison Doree",
    category: "Hospitality · Brand & Web",
    blurb:
      "Editorial brand site with gallery, story, and enquiry flow — a digital storefront that matches the offline experience.",
    tags: ["Brand", "Website", "CMS"],
    image: "/portfolio/maison-doree.png",
    url: "#",
    year: "2025",
  },
  {
    name: "SP Solution",
    category: "B2B Services · Website",
    blurb:
      "Corporate services site with clear service pillars, credibility markers, and lead-gen forms wired to their CRM.",
    tags: ["Website", "Leads", "SEO"],
    image: "/portfolio/sp-solution.png",
    url: "https://sp-solution.in/",
    year: "2025",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-12 md:py-16">
      <div className="container-viora">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead
            index="03"
            eyebrow="Client results"
            title="Businesses we've helped grow."
            sub="A glimpse of recent partners — from local businesses to service-led brands. Every engagement tied to a business outcome, not a scope doc."
          />
          <a
            href="#contact"
            data-cursor="hover"
            className="hidden shrink-0 items-center gap-2 text-sm text-white/70 hover:text-white md:inline-flex"
          >
            Want your business next?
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
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              data-cursor="view"
            >
              <TiltCard intensity={5}>
                <a
                  href={p.url}
                  target={p.url.startsWith("http") ? "_blank" : undefined}
                  rel={p.url.startsWith("http") ? "noreferrer" : undefined}
                  className="group relative block cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] transition-all duration-500"
                >
                  {/* Screenshot */}
                  <div className="relative aspect-[5/3] overflow-hidden bg-white/[0.02]">
                    <motion.img
                      src={p.image}
                      alt={`${p.name} website screenshot`}
                      loading="lazy"
                      initial={{ scale: 1.02, opacity: 0.9 }}
                      whileHover={{ scale: 1.06, opacity: 1 }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />

                    {/* Bottom fade so text sits well when card body meets image */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Year badge */}
                    <div className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur">
                      {p.year}
                    </div>

                    {/* Live pill */}
                    {p.url.startsWith("http") && (
                      <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300 backdrop-blur">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live
                      </div>
                    )}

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
                    <div className="text-[11px] font-mono uppercase tracking-wider text-viora-cyan">
                      {p.category}
                    </div>
                    <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-xl font-medium tracking-tight text-white">
                      <ScrambleText text={p.name} triggerOnHover />
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-viora-cyan"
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
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-viora-electric/0 transition-all duration-500 group-hover:ring-viora-electric/40" />
                </a>
              </TiltCard>
            </motion.article>
          ))}
        </div>

        <SectionCTA
          prompt="Ready for your business to show up here? Let's talk about the numbers you want to move."
          primary={{ label: "Book a growth call", href: "#contact" }}
          secondary={{ label: "See the plan", href: "#pricing" }}
        />
      </div>
    </section>
  );
}
