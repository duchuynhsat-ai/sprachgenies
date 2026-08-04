import Section from "../shared/Section";

const values = [
  {
    icon: "🧠",
    title: "Mindset",
    desc: "Đổi tư duy trước khi học ngoại ngữ.",
  },
  {
    icon: "📅",
    title: "Plan",
    desc: "Lộ trình học rõ ràng mỗi ngày.",
  },
  {
    icon: "🧩",
    title: "Chunking",
    desc: "Học theo cụm thay vì từng từ.",
  },
  {
    icon: "🤖",
    title: "AI Learning",
    desc: "AI đồng hành và theo dõi tiến trình.",
  },
];

export default function Trust() {
  return (
    <Section className="bg-orange-50">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {values.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="text-5xl">
              {item.icon}
            </div>

            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              {item.title}
            </h3>

            <p className="mt-3 text-gray-600">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}