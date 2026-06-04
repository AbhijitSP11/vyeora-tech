import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
  intensity?: number;
};

export default function TiltCard({
  children,
  className = "",
  intensity = 10,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 250, damping: 24 });
  const smy = useSpring(my, { stiffness: 250, damping: 24 });

  const rotateX = useTransform(smy, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(smx, [0, 1], [-intensity, intensity]);
  const glareX = useTransform(smx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smy, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width);
        my.set((e.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
      className={`relative ${className}`}
    >
      <div style={{ transform: "translateZ(40px)" }} className="h-full w-full">
        {children}
      </div>
      <motion.div
        aria-hidden
        style={{
          background: `radial-gradient(circle at ${glareX.get()} ${glareY.get()}, rgba(91,184,255,0.18), transparent 50%)`,
          x: useTransform(smx, [0, 1], [-20, 20]),
          y: useTransform(smy, [0, 1], [-20, 20]),
        }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 mix-blend-screen transition-opacity duration-500 hover:opacity-100"
      />
    </motion.div>
  );
}
