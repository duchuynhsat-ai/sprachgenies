import Section from "../shared/Section";
import Heading from "../shared/Heading";

const methods = [
  {
    step: "01",
    icon: "🧠",
    title: "Mindset",
    description: "Xây dựng tư duy học ngôn ngữ đúng ngay từ đầu.",
  },
  {
    step: "02",
    icon: "📅",
    title: "Planning",
    description: "Có lộ trình rõ ràng theo từng ngày học.",
  },
  {
    step: "03",
    icon: "🧩",
    title: "Chunking",
    description: "Học theo cụm giúp ghi nhớ nhanh hơn.",
  },
  {
    step: "04",
    icon: "🎧",
    title: "Input",
    description: "Nghe và đọc đúng để não tiếp thu tự nhiên.",
  },
  {
    step: "05",
    icon: "🗣️",
    title: "Output",
    description: "Luyện nói và viết theo đúng quy trình.",
  },
  {
    step: "06",
    icon: "🏆",
    title: "Mastery",
    description: "Biến tiếng Đức thành phản xạ tự nhiên.",
  },
];

export default function Method() {
  return (
    <Section className="bg-white">
      <Heading
        title="Phương pháp SprachGenies"
        subtitle="6 bước giúp bạn học tiếng Đức thông minh hơn."
      />

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {methods.map((item) => (
          <div
            key={item.step}
            className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-5xl">{item.icon}</span>

              <span className="text-4xl font-black text-orange-100 group-hover:text-orange-500">
                {item.step}
              </span>
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              {item.title}
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}