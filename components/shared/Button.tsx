import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const styles = {
    primary:
      "rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700",

    secondary:
      "rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-100",
  };

  if (href) {
    return (
      <Link
        href={href}
        className={`${styles[variant]} ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={`${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}