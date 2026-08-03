type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const base =
    "rounded-xl px-6 py-3 font-semibold transition-all duration-300";

  const styles =
    variant === "primary"
      ? "bg-orange-600 text-white hover:bg-orange-700"
      : "border border-gray-300 bg-white hover:bg-gray-100";

  return (
    <button className={`${base} ${styles}`}>
      {children}
    </button>
  );
}