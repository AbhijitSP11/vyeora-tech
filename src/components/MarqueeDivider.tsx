import Marquee from "./fx/Marquee";

type Props = {
  items: string[];
  reverse?: boolean;
  className?: string;
};

export default function MarqueeDivider({
  items,
  reverse = false,
  className = "",
}: Props) {
  return (
    <div
      className={`relative py-6 sm:py-10 ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <Marquee speed={50} reverse={reverse}>
        {items.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-6 font-display text-4xl font-medium tracking-tightest-2 text-white/[0.08] sm:gap-10 sm:text-6xl md:text-8xl"
          >
            {item.split(" ").map((w, wi) => (
              <span
                key={wi}
                className={
                  wi % 2 === 1
                    ? "font-serif italic font-normal text-veyora-electric/20"
                    : ""
                }
              >
                {w}{" "}
              </span>
            ))}
            <svg
              viewBox="0 0 40 40"
              className="h-6 w-6 text-veyora-electric/40 sm:h-10 sm:w-10"
            >
              <polygon points="20,4 24,16 36,20 24,24 20,36 16,24 4,20 16,16" fill="currentColor" />
            </svg>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
