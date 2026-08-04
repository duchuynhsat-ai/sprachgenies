import Section from "../shared/Section";
import Heading from "../shared/Heading";

export default function Journey() {
  return (
    <Section className="bg-gray-50">
      <Heading
        title="Hành trình học tập"
        subtitle="Từng bước giúp bạn chinh phục tiếng Đức."
      />

      <div className="mt-16 grid gap-8 md:grid-cols-4">

        <div className="rounded-2xl bg-white p-6 shadow">
          <div className="text-4xl">🎯</div>

          <h3 className="mt-4 text-xl font-bold">
            Mục tiêu
          </h3>

          <p className="mt-2 text-gray-600">
            Xác định trình độ và mục tiêu học tập.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <div className="text-4xl">🧠</div>

          <h3 className="mt-4 text-xl font-bold">
            Chunking
          </h3>

          <p className="mt-2 text-gray-600">
            Học theo cụm giúp ghi nhớ tự nhiên.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <div className="text-4xl">🤖</div>

          <h3 className="mt-4 text-xl font-bold">
            AI Teacher
          </h3>

          <p className="mt-2 text-gray-600">
            AI đồng hành luyện tập mỗi ngày.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <div className="text-4xl">🏆</div>

          <h3 className="mt-4 text-xl font-bold">
            Thành thạo
          </h3>

          <p className="mt-2 text-gray-600">
            Biến tiếng Đức thành phản xạ tự nhiên.
          </p>
        </div>

      </div>
    </Section>
  );
}