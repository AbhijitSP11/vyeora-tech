import { motion } from "framer-motion";
import { SectionHead } from "./Services";
import SectionCTA from "./SectionCTA";

const steps = [
  {
    n: "01",
    title: "Understand the business",
    body: "One working session to map where revenue comes from, who your customers are, and what &lsquo;growth&rsquo; actually means for you this year.",
  },
  {
    n: "02",
    title: "Design for the outcome",
    body: "We work backward from the number that matters &mdash; leads, signups, retention &mdash; and shape the design around it.",
  },
  {
    n: "03",
    title: "Ship in small, measured pieces",
    body: "Weekly demos. Analytics wired from day one. Every release comes with a hypothesis and a metric so you know what worked.",
  },
  {
    n: "04",
    title: "Grow after launch",
    body: "We stick around to iterate on the winners, kill the losers, and keep the numbers moving in the right direction.",
  },
];

export default function Process() {
  return (
    <section id="approach" className="relative py-24 md:py-36">
      <div className="container-viora">
        <SectionHead
          index="05"
          eyebrow="Our approach"
          title="How we turn software into growth."
          sub="Every engagement runs on the same four beats &mdash; each one tied to a business number you agreed with us on day one."
        />

        <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="border-t border-white/10 pt-6"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs tracking-widest text-white/40">
                  {s.n}
                </span>
                <h3 className="font-display text-xl font-medium tracking-tight text-white sm:text-2xl">
                  {s.title}
                </h3>
              </div>
              <p
                className="mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base"
                dangerouslySetInnerHTML={{ __html: s.body }}
              />
            </motion.div>
          ))}
        </div>

        <SectionCTA
          prompt="Ready to run this playbook on your business? First step is a 30-min call."
          primary={{ label: "Book a growth call", href: "#contact" }}
          secondary={{ label: "See the plan", href: "#pricing" }}
        />
      </div>
    </section>
  );
}
