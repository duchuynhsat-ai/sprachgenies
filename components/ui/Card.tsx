type CardProps = {
  children: React.ReactNode;
};

export default function Card({
  children,
}: CardProps) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {children}
    </div>
  );
}