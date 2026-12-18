// Placeholder for your photo: a soft gradient shape with initials.
// Replace with a real <Image> (photo in /public) when you have one.
export default function AvatarPlaceholder({ name }: { name: string }) {
  // First and last name initials, e.g. "Kris John A. Mag-aso" -> "KM".
  const parts = name.split(" ");
  const initials = parts[0].charAt(0) + parts[parts.length - 1].charAt(0);

  return (
    <div
      role="img"
      aria-label={`Placeholder portrait of ${name}`}
      className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[2.5rem]"
      style={{
        backgroundColor: "#0c0c10",
        backgroundImage:
          "radial-gradient(60% 55% at 25% 20%, #3d2fe6, transparent 70%), radial-gradient(60% 55% at 80% 85%, #ff6b4a, transparent 70%)",
      }}
    >
      <span aria-hidden="true" className="text-[7rem] font-bold tracking-tighter text-white/80">
        {initials}
      </span>
    </div>
  );
}
