import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 250, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 250, damping: 28, mass: 0.6 });

  const [variant, setVariant] = useState<"default" | "hover" | "view">(
    "default"
  );
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);

    const interactive = "a, button, [data-cursor]";
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest(interactive)) {
        const node = t.closest(interactive) as HTMLElement;
        const dc = node.getAttribute("data-cursor");
        setVariant(dc === "view" ? "view" : "hover");
      } else {
        setVariant("default");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("mouseover", onOver);
    };
  }, [visible, x, y]);

  const ringSize = variant === "hover" ? 56 : variant === "view" ? 84 : 28;
  const dotSize = variant === "default" ? 5 : 0;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
      >
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            borderColor:
              variant === "view"
                ? "rgba(91,184,255,0.9)"
                : variant === "hover"
                ? "rgba(45,142,255,0.9)"
                : "rgba(168,214,255,0.5)",
          }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] backdrop-blur-[2px]"
        >
          {variant === "view" && (
            <div className="flex h-full w-full items-center justify-center text-[10px] font-mono uppercase tracking-widest text-veyora-cyan">
              view
            </div>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[101] hidden md:block"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      >
        <motion.div
          animate={{ width: dotSize, height: dotSize }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-veyora-cyan shadow-[0_0_12px_rgba(91,184,255,0.9)]"
        />
      </motion.div>
    </>
  );
}
