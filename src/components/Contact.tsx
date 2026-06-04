import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Check } from "lucide-react";
import Magnetic from "./fx/Magnetic";
import RevealText from "./fx/RevealText";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-20 md:py-32">
      <div className="container-veyora">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-veyora-ink/60 via-veyora-surface to-veyora-deep p-6 sm:p-10 md:p-16">
          {/* Rays */}
          <div className="absolute -left-32 -top-32 h-96 w-96 rotate-45 bg-gradient-to-r from-veyora-electric/30 to-transparent blur-3xl" />
          <div className="absolute -right-32 -bottom-32 h-96 w-96 -rotate-45 bg-gradient-to-l from-veyora-cyan/20 to-transparent blur-3xl" />

          {/* Crystal echo */}
          <img
            src="/logo.svg"
            alt=""
            className="pointer-events-none absolute right-10 top-10 hidden h-40 w-auto opacity-10 md:block"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] tracking-[0.4em] text-white/30">
                  (06)
                </span>
                <div className="section-eyebrow">Get in touch</div>
              </div>
              <h2 className="mt-5 font-display text-3xl font-medium tracking-tightest-2 sm:text-4xl md:text-5xl lg:text-6xl">
                <RevealText text="Let's build something" />{" "}
                <span className="font-serif italic font-normal text-gradient-blue tracking-tight">
                  <RevealText text="powerful." delay={0.2} />
                </span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
                Tell us about your project — a half-baked idea is fine. We
                reply within one business day with next steps or a clear
                referral if we&apos;re not the right fit.
              </p>

              <div className="mt-10 space-y-4">
                <ContactItem
                  icon={<Mail size={16} />}
                  label="Email"
                  value="hello@veyora.tech"
                  href="mailto:hello@veyora.tech"
                />
                <ContactItem
                  icon={<MapPin size={16} />}
                  label="Studio"
                  value="Remote-first · Headquartered in Pune, India"
                />
              </div>
            </div>

            {/* Form */}
            <motion.form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setTimeout(() => setSent(false), 4000);
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card relative space-y-4 p-5 sm:p-6 md:p-8"
            >
              <Field label="Your name" name="name" placeholder="Alex Doe" />
              <Field
                label="Work email"
                name="email"
                type="email"
                placeholder="alex@company.com"
              />
              <Field label="Company" name="company" placeholder="Acme Inc." />
              <Field
                label="Project budget"
                name="budget"
                placeholder="$10k – $25k"
              />
              <TextArea
                label="Tell us about your project"
                name="message"
                placeholder="What are you building? When do you need it live?"
              />

              <Magnetic strength={0.3} className="mt-2 block w-full">
                <button
                  type="submit"
                  disabled={sent}
                  data-cursor="hover"
                  className="btn-primary w-full justify-center"
                >
                  {sent ? (
                    <>
                      <Check size={16} /> Message sent — we&apos;ll be in touch
                    </>
                  ) : (
                    <>
                      Send message
                      <Send size={14} />
                    </>
                  )}
                </button>
              </Magnetic>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const Inner = (
    <div className="group flex items-center gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-veyora-electric/30 bg-veyora-electric/10 text-veyora-cyan">
        {icon}
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-white/40">
          {label}
        </div>
        <div className="text-sm text-white group-hover:text-veyora-cyan">
          {value}
        </div>
      </div>
    </div>
  );
  return href ? <a href={href}>{Inner}</a> : <div>{Inner}</div>;
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/50">
        {label}
      </span>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-veyora-electric/60 focus:outline-none focus:ring-2 focus:ring-veyora-electric/20"
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/50">
        {label}
      </span>
      <textarea
        required
        name={name}
        rows={4}
        placeholder={placeholder}
        className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-veyora-electric/60 focus:outline-none focus:ring-2 focus:ring-veyora-electric/20"
      />
    </label>
  );
}
