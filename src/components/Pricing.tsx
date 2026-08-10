import { motion } from "framer-motion";
import { Check, ArrowRight, Eye, Rocket, Repeat } from "lucide-react";
import { SectionHead } from "./Services";
import Magnetic from "./fx/Magnetic";
import SectionCTA from "./SectionCTA";

const included = [
  "Custom design that matches your brand",
  "Full-stack build by senior engineers",
  "Hosting, SSL, backups & uptime handled",
  "Unlimited edits — keep the momentum",
  "Monthly growth report (leads, traffic, SEO)",
  "Conversion tracking wired in from day one",
  "48-hour turnaround on content changes",
  "You own the code, content, and domain",
];

const steps = [
  {
    icon: Eye,
    title: "See it first, risk-free",
    body: "We design your site or app up front. You only pay when you&rsquo;re confident it will move the numbers.",
  },
  {
    icon: Rocket,
    title: "Launch inside a week",
    body: "Once you approve, we ship it live &mdash; typically within seven days &mdash; with analytics wired in.",
  },
  {
    icon: Repeat,
    title: "Grow together, monthly",
    body: "Edits, updates, uptime, and a monthly growth report land in your inbox for as long as we&rsquo;re on the plan.",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-12 md:py-16">
      <div className="container-viora">
        <SectionHead
          index="06"
          eyebrow="The plan"
          title="A growth partner on retainer, not another vendor."
          sub="One clean scope covers the design, the build, the hosting, and every edit &mdash; so your team can focus on the business, not the software. Priced to the outcomes you actually want."
        />

        {/* Hero plan */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 overflow-hidden rounded-3xl bg-white p-8 sm:p-12 md:p-16"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-viora-electric/15 blur-3xl" />

          <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-black/60">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Monthly plan
              </div>

              <h3 className="mt-6 font-display text-3xl font-medium leading-[1.1] tracking-tightest-2 text-black sm:text-4xl md:text-5xl">
                The Growth Plan
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/60 sm:text-lg">
                Website, apps, edits, and monthly growth reporting &mdash;
                bundled into one honest scope, no lock-in, no surprises. Priced
                to the outcomes your business actually needs.
              </p>

              <div className="mt-8">
                <div className="font-display text-5xl font-medium leading-[1] tracking-tightest-2 text-black sm:text-6xl">
                  Let&rsquo;s talk.
                </div>
                <p className="mt-3 max-w-sm text-sm text-black/55">
                  Every business is different. We send a fixed quote within 48
                  hours of a short call &mdash; no ballpark games, no pressure.
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1.5 text-xs font-mono uppercase tracking-widest text-black/50">
                <li>No setup fee</li>
                <li>&middot; No contract</li>
                <li>&middot; Cancel anytime</li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <Magnetic strength={0.3}>
                <a
                  href="#contact"
                  data-cursor="hover"
                  className="group inline-flex w-full items-center justify-between rounded-full bg-black px-6 py-4 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-black/85"
                >
                  Book a growth call
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </Magnetic>
              <a
                href="#contact"
                data-cursor="hover"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-black/15 bg-white px-6 py-4 text-sm font-medium text-black transition-all hover:border-black/30 hover:bg-black/[0.03]"
              >
                See your site first, free
              </a>
              <p className="mt-1 text-center text-xs text-black/50">
                We design it before you pay. If it doesn&rsquo;t work for you,
                you owe us nothing.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Alt options */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <AltOption
            tag="Prefer annual?"
            headline="Pay up front, save two months."
            sub="Same plan, longer runway. Ask us for annual pricing on the call."
          />
          <AltOption
            tag="Rather own it outright?"
            headline="One-time fixed-scope projects"
            sub="Your team takes the codebase and grows it from there. We&rsquo;ll scope and quote it in the same call."
          />
        </div>

        {/* What's included */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-10"
        >
          <div className="flex items-baseline justify-between">
            <h4 className="font-display text-2xl font-medium text-white sm:text-3xl">
              What&rsquo;s included
            </h4>
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
              Everything &middot; no add-ons
            </span>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-white/75 sm:text-base"
              >
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-black">
                  <Check size={12} strokeWidth={3} />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Three-step process */}
        <div className="mt-14">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.4em] text-white/30">
              How it works
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80">
                    <s.icon size={16} />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-white/40">
                    Step 0{i + 1}
                  </span>
                </div>
                <h5 className="mt-5 font-display text-xl font-medium text-white">
                  {s.title}
                </h5>
                <p
                  className="mt-2 text-sm leading-relaxed text-white/60"
                  dangerouslySetInnerHTML={{ __html: s.body }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Fine print */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>Fixed quotes within 48 hours. No pressure, no follow-up spam.</p>
          <a
            href="#contact"
            className="underline underline-offset-4 hover:text-white"
            data-cursor="hover"
          >
            Need something bigger? Let&rsquo;s scope it &rarr;
          </a>
        </div>

        <SectionCTA
          variant="light"
          prompt="Not sure if it&rsquo;s the right fit for your business? Let&rsquo;s find out on a 30-min call."
          primary={{ label: "Book a growth call", href: "#contact" }}
        />
      </div>
    </section>
  );
}

function AltOption({
  tag,
  headline,
  sub,
}: {
  tag: string;
  headline: string;
  sub: string;
}) {
  return (
    <motion.a
      href="#contact"
      data-cursor="hover"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="group flex items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-white/20 hover:bg-white/[0.04] sm:p-7"
    >
      <div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-white/40">
          {tag}
        </div>
        <div className="mt-2 font-display text-xl font-medium text-white sm:text-2xl">
          {headline}
        </div>
        <p className="mt-1.5 text-sm text-white/55">{sub}</p>
      </div>
      <ArrowRight
        size={20}
        className="shrink-0 text-white/40 transition-all group-hover:translate-x-1 group-hover:text-white"
      />
    </motion.a>
  );
}
