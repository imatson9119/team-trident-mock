export function Avatar({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center border border-abyss-700 bg-abyss-900 font-mono text-foam-50 ${
        size === "lg" ? "h-20 w-20 text-xl" : "h-14 w-14 text-base"
      }`}
    >
      {initials}
    </div>
  );
}
