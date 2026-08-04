import Section from "../shared/Section";
import Heading from "../shared/Heading";

export default function About() {
  return (
    <Section>

      <Heading
        title="SprachGenies là gì?"
        subtitle="Một hệ thống học tiếng Đức bằng tư duy, không phải học thuộc."
      />

      <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">

        {/* Left */}

        <div>

          <div className="space-y-8">

            <div className="flex gap-5">

              <div className="text-4xl">
                🧠
              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  Học bằng hệ thống
                </h3>

                <p className="mt-2 text-gray-600">
                  Không học từng từ riêng lẻ mà xây dựng toàn bộ hệ thống ngôn ngữ.
                </p>

              </div>

            </div>

            <div className="flex gap-5">

              <div className="text-4xl">
                🧩
              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  Chunking Method
                </h3>

                <p className="mt-2 text-gray-600">
                  Ghi nhớ theo cụm giúp nói tự nhiên giống người Đức.
                </p>

              </div>

            </div>

            <div className="flex gap-5">

              <div className="text-4xl">
                🚀
              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  AI + Dashboard
                </h3>

                <p className="mt-2 text-gray-600">
                  Theo dõi tiến trình học và luyện tập mỗi ngày.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Right */}

        <div>

          <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-orange-600 p-10 text-white shadow-2xl">

            <p className="text-sm uppercase tracking-widest opacity-80">
              SprachGenies
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Learn Smarter.
            </h2>

            <p className="mt-6 text-lg leading-8">

              Học tiếng Đức không phải chăm chỉ hơn.

              <br />

              Mà thông minh hơn.

            </p>

            <div className="mt-10 rounded-2xl bg-white/20 p-6 backdrop-blur">

              <p className="font-semibold">
                ✔ Dashboard
              </p>

              <p className="font-semibold">
                ✔ AI Teacher
              </p>

              <p className="font-semibold">
                ✔ Chunking
              </p>

              <p className="font-semibold">
                ✔ Videos
              </p>

            </div>

          </div>

        </div>

      </div>

    </Section>
  );
}