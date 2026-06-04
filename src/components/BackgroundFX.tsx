import { motion } from "framer-motion";

export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Diagonal light rays — mirror the logo composition */}
      <div className="absolute -left-40 -top-40 h-[600px] w-[600px] opacity-50">
        <div className="absolute inset-0 rotate-[25deg] bg-gradient-to-r from-veyora-electric/30 via-veyora-electric/0 to-transparent blur-3xl" />
      </div>
      <div className="absolute -right-40 -bottom-40 h-[600px] w-[600px] opacity-50">
        <div className="absolute inset-0 -rotate-[25deg] bg-gradient-to-l from-veyora-electric/30 via-veyora-electric/0 to-transparent blur-3xl" />
      </div>

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-veyora-azure/20 blur-[100px]"
      />
      <motion.div
        animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[15%] top-[60%] h-96 w-96 rounded-full bg-veyora-cyan/15 blur-[120px]"
      />

      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-veyora-deep/80" />
    </div>
  );
}
