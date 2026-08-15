import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./Services";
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
    year: "2026",
  },
  {
    name: "Maison Doree",
    category: "Hospitality · Brand & Web",
    blurb:
      "Editorial brand site with gallery, story, and enquiry flow — a digital storefront that matches the offline experience.",
    tags: ["Brand", "Website", "CMS"],
    image: "/portfolio/maison-doree.png",
    url: "#",
    year: "2026",
  },
  {
    name: "Coffee House",
    category: "F&B · Website",
    blurb:
      "A warm, image-led site for a specialty coffee brand — menu, story, and location flow designed to pull walk-ins and online orders.",
    tags: ["Website", "Brand", "Menu"],
    image: "/portfolio/coffee-website.png",
    url: "#",
    year: "2026",
  },
  {
    name: "SP Solution",
    category: "B2B Services · Website",
    blurb:
      "Corporate services site with clear service pillars, credibility markers, and lead-gen forms wired to their CRM.",
    tags: ["Website", "Leads", "SEO"],
    image: "/portfolio/sp-solution.png",
    url: "https://sp-solution.in/",
    year: "2026",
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

        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const isLive = p.url.startsWith("http");
            return (
              <motion.a
                key={p.name}
                href={p.url}
                target={isLive ? "_blank" : undefined}
                rel={isLive ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                data-cursor="view"
                className="group block rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-white/[0.06]"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white">
                  <motion.img
                    src={p.image}
                    alt={`${p.name} website screenshot`}
                    loading="lazy"
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                  {isLive && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/85 backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Live
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="px-2 pb-1 pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                      {p.category}
                    </span>
                    <span className="font-mono text-[10px] text-white/30">{p.year}</span>
                  </div>

                  <h3 className="mt-1.5 flex items-center gap-1.5 font-display text-[17px] font-medium tracking-tight text-white">
                    <ScrambleText text={p.name} triggerOnHover />
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-viora-cyan"
                    />
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/55">
                    {p.blurb}
                  </p>
                </div>
              </motion.a>
            );
          })}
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
