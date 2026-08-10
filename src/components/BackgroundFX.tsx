export default function BackgroundFX() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Soft top glow only — subtle, single accent */}
      <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-viora-electric/[0.06] blur-[120px]" />

      {/* Very subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-20" />
    </div>
  );
}
