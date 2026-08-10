import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Magnetic from "./fx/Magnetic";

type Props = {
  prompt: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  variant?: "dark" | "light";
};

export default function SectionCTA({
  prompt,
  primary,
  secondary,
  variant = "dark",
}: Props) {
  const isLight = variant === "light";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className={`mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl border px-6 py-5 sm:flex-row sm:items-center sm:px-8 ${
        isLight
          ? "border-black/10 bg-white text-black"
          : "border-white/10 bg-white/[0.03] text-white"
      }`}
    >
      <p
        className={`text-sm sm:text-base ${
          isLight ? "text-black/70" : "text-white/70"
        }`}
      >
        {prompt}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {secondary && (
          <a
            href={secondary.href}
            data-cursor="hover"
            className={`inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 transition-colors ${
              isLight
                ? "text-black/70 hover:text-black"
                : "text-white/70 hover:text-white"
            }`}
          >
            {secondary.label}
          </a>
        )}
        <Magnetic strength={0.25}>
          <a
            href={primary.href}
            data-cursor="hover"
            className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 ${
              isLight
                ? "bg-black text-white hover:bg-black/85"
                : "bg-white text-black hover:bg-white/90"
            }`}
          >
            {primary.label}
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </Magnetic>
      </div>
    </motion.div>
  );
}
