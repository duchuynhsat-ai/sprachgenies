type SectionTitleProps = {
  badge: string;
  title: string;
  subtitle: string;
};

export default function SectionTitle({
  badge,
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="text-center">
      <p className="font-semibold uppercase tracking-[4px] text-orange-600">
        {badge}
      </p>

      <h2 className="mt-4 text-5xl font-bold">
        {title}
      </h2>

      <p className="mt-6 text-xl text-gray-500">
        {subtitle}
      </p>
    </div>
  );
}