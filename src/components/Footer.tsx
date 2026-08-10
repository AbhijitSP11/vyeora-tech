import { Github, Linkedin, Twitter } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-white/[0.02] backdrop-blur-xl">
      <div className="container-viora py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo size={28} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              The growth partner for ambitious businesses. We build the
              websites, apps, and tools that turn small businesses into real
              brands. Office in Mumbai.
            </p>
            <div className="mt-6 flex gap-3">
              <Social icon={<Twitter size={14} />} href="#" />
              <Social icon={<Linkedin size={14} />} href="#" />
              <Social icon={<Github size={14} />} href="#" />
            </div>
          </div>

          <FooterCol
            title="Studio"
            links={[
              ["Our story", "#story"],
              ["Approach", "#approach"],
              ["Pricing", "#pricing"],
              ["Contact", "#contact"],
            ]}
          />
          <FooterCol
            title="What we do"
            links={[
              ["Web", "#services"],
              ["Mobile", "#services"],
              ["Design", "#services"],
              ["AI", "#services"],
            ]}
          />
          <FooterCol
            title="Resources"
            links={[
              ["Case studies", "#portfolio"],
              ["Blog", "#"],
              ["Careers", "#"],
              ["Privacy", "#"],
            ]}
          />
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 md:flex-row">
          <div className="text-xs text-white/40">
            © {new Date().getFullYear()} Viora Tech. All rights reserved.
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/30">
            Crafted with care · India ⇄ World
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
        {title}
      </div>
      <ul className="mt-5 space-y-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Social({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      aria-label="social"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
    >
      {icon}
    </a>
  );
}
