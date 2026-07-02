const gradients = [
  "from-current-500 to-abyss-700",
  "from-abyss-600 to-current-700",
  "from-brass-500 to-abyss-700",
  "from-current-700 to-abyss-800",
  "from-abyss-700 to-current-500",
];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function Avatar({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const gradient = gradients[hash(name) % gradients.length];
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center rounded-full bg-gradient-to-br font-display font-bold text-white ${gradient} ${
        size === "lg" ? "h-24 w-24 text-2xl" : "h-16 w-16 text-lg"
      }`}
    >
      {initials}
    </div>
  );
}
