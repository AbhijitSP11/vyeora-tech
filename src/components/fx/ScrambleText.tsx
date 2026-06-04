import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*?/\\<>";

type Props = {
  text: string;
  className?: string;
  speed?: number;
  triggerOnHover?: boolean;
  delay?: number;
};

export default function ScrambleText({
  text,
  className = "",
  speed = 50,
  triggerOnHover = false,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(text);
  const iterRef = useRef(0);

  const run = () => {
    iterRef.current = 0;
    const total = text.length;
    const interval = setInterval(() => {
      const i = iterRef.current;
      const next = text
        .split("")
        .map((ch, idx) => {
          if (idx < i) return text[idx];
          if (ch === " ") return " ";
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      setDisplay(next);
      iterRef.current += 1 / 2;
      if (iterRef.current >= total) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, speed);
  };

  useEffect(() => {
    if (triggerOnHover) return;
    if (inView) {
      const id = setTimeout(run, delay);
      return () => clearTimeout(id);
    }
  }, [inView, triggerOnHover]);

  return (
    <span
      ref={ref}
      onMouseEnter={triggerOnHover ? run : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
