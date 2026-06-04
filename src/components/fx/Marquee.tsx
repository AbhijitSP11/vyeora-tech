import { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
};

export default function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
  pauseOnHover = false,
}: Props) {
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <motion.div
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
        whileHover={pauseOnHover ? { animationPlayState: "paused" } : undefined}
        className="flex shrink-0 items-center gap-6 pr-6 sm:gap-12 sm:pr-12"
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
