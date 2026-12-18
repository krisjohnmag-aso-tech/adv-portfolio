interface CoverArtProps {
  title: string;
  colors: [string, string];
  /** Shifts the shapes so neighbouring covers don't look identical. */
  variant?: number;
  className?: string;
}

// Generated cover art: soft colour blobs on a deep background, plus a huge
// faint initial. No image files needed. Swap for real screenshots any time by
// replacing this component's output with a next/image.
const POSITIONS = [
  ["18% 22%", "82% 78%"],
  ["80% 20%", "22% 82%"],
  ["25% 78%", "78% 25%"],
  ["70% 70%", "28% 30%"],
];

export default function CoverArt({ title, colors, variant = 0, className = "" }: CoverArtProps) {
  const [a, b] = POSITIONS[variant % POSITIONS.length];
  return (
    <div
      role="img"
      aria-label={`Abstract cover art for ${title}`}
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        backgroundColor: "#0c0c10",
        backgroundImage: `radial-gradient(55% 65% at ${a}, ${colors[0]}, transparent 70%), radial-gradient(55% 65% at ${b}, ${colors[1]}, transparent 70%)`,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center text-[clamp(8rem,30vw,22rem)] font-bold leading-none tracking-tighter text-white/10"
      >
        {title.charAt(0)}
      </span>
    </div>
  );
}
