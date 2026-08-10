import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Check, AlertCircle } from "lucide-react";
import Magnetic from "./fx/Magnetic";
import RevealText from "./fx/RevealText";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const formEl = e.currentTarget;
    const payload = new FormData(formEl);
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/send-mail.php", { method: "POST", body: payload });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("sent");
      formEl.reset();
      setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="relative py-12 md:py-16">
      <div className="container-viora">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.03] p-6 sm:p-10 md:p-16">
          {/* Soft single accent glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-viora-electric/[0.08] blur-3xl" />

          {/* Crystal echo */}
          <img
            src="/logo.svg"
            alt=""
            className="pointer-events-none absolute right-10 top-10 hidden h-40 w-auto opacity-[0.06] md:block"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] tracking-[0.4em] text-white/30">
                  (06)
                </span>
                <div className="section-eyebrow">Get in touch</div>
              </div>
              <h2 className="mt-5 font-display text-3xl font-medium tracking-tightest-2 text-white sm:text-4xl md:text-5xl lg:text-6xl">
                <RevealText text="Let's grow your" />{" "}
                <span className="font-serif italic font-normal text-white/50 tracking-tight">
                  <RevealText text="business." delay={0.2} />
                </span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
                Tell us where your business is stuck &mdash; leads, retention,
                internal chaos, whatever. We reply within one business day with
                a plan, or an honest referral if we&apos;re not the right fit.
              </p>

              <div className="mt-10 space-y-4">
                <ContactItem
                  icon={<Mail size={16} />}
                  label="Email"
                  value="team@viora-tech.com"
                  href="mailto:team@viora-tech.com"
                />
                <ContactItem
                  icon={<MapPin size={16} />}
                  label="Office"
                  value="Mumbai"
                />
              </div>
            </div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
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
              <Field label="Company" name="company" placeholder="Acme Inc." required={false} />
              <Field
                label="Rough budget or timeline"
                name="budget"
                placeholder="Not sure yet? Just tell us your goal."
                required={false}
              />
              <TextArea
                label="What's your business trying to solve?"
                name="message"
                placeholder="More leads? A new product? Replacing a broken vendor? Tell us the outcome you want."
              />

              {/* Honeypot — hidden from users, catches bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] top-auto h-0 w-0 opacity-0"
              />

              <Magnetic strength={0.3} className="mt-2 block w-full">
                <button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  data-cursor="hover"
                  className="btn-primary w-full justify-center"
                >
                  {status === "sent" ? (
                    <>
                      <Check size={16} /> Thanks &mdash; we&apos;ll be in touch within a day
                    </>
                  ) : status === "sending" ? (
                    <>Sending&hellip;</>
                  ) : (
                    <>
                      Book a growth call
                      <Send size={14} />
                    </>
                  )}
                </button>
              </Magnetic>

              {status === "error" && (
                <div className="flex items-start gap-2 rounded-lg border border-red-400/30 bg-red-400/10 px-3 py-2 text-xs text-red-200">
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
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
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80">
        {icon}
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-white/40">
          {label}
        </div>
        <div className="text-sm text-white group-hover:text-white/80">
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
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white/50">
        {label}
      </span>
      <input
        required={required}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/10"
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
        className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/10"
      />
    </label>
  );
}
