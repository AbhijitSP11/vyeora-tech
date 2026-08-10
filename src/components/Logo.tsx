type Props = {
  size?: number;
  withWordmark?: boolean;
  className?: string;
};

export default function Logo({ size = 40, withWordmark = true, className = "" }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src="/logo.png"
        alt="Viora Tech"
        width={size * 1.2}
        height={size * 1.2}
        className="drop-shadow-[0_0_20px_rgba(45,142,255,0.45)]"
      />
      {withWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-medium tracking-[0.38em] text-white">
            VIORA
          </span>
          <span className="mt-1 font-mono text-[9px] font-normal tracking-[0.48em] text-viora-cyan">
            TECH
          </span>
        </div>
      )}
    </div>
  );
}
