"use client";

type DividerProps = {
  fromColor: string;
  toColor: string;
  direction?: "down" | "up";
  className?: string;
};

export default function SectionDivider({
  fromColor,
  toColor,
  direction = "down",
  className = "",
}: DividerProps) {
  if (direction === "up") {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ height: 80, background: toColor }}>
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "100%" }}
          aria-hidden="true"
        >
          <polygon points="0,80 1440,0 1440,80" fill={fromColor} />
        </svg>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ height: 80, background: fromColor }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "100%" }}
        aria-hidden="true"
      >
        <polygon points="0,0 1440,0 1440,80" fill={toColor} />
      </svg>
    </div>
  );
}
