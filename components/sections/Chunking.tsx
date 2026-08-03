import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Chunking() {
  return (
    <section
      id="chunking"
      className="bg-white py-28"
    >
      <div className="mx-auto max-w-7xl px-8">

        <SectionTitle
          badge="Chunking"
          title="Đừng học từng từ."
          subtitle="Hãy học theo cụm từ."
        />

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">

          {/* Sai */}

          <div className="rounded-3xl border p-10">

            <h3 className="text-2xl font-bold text-red-500">
              ❌ Cách học cũ
            </h3>

            <ul className="mt-8 space-y-5 text-2xl">

              <li>gehen</li>

              <li>essen</li>

              <li>machen</li>

              <li>lernen</li>

            </ul>

          </div>

          {/* Đúng */}

          <div className="rounded-3xl bg-orange-50 p-10">

            <h3 className="text-2xl font-bold text-orange-600">
              ✅ SprachGenies
            </h3>

            <ul className="mt-8 space-y-5 text-2xl">

              <li>spazieren gehen</li>

              <li>Frühstück essen</li>

              <li>Hausaufgaben machen</li>

              <li>Deutsch lernen</li>

            </ul>

          </div>

        </div>

        <div className="mt-20 text-center">

          <p className="mb-8 text-xl text-gray-600">

            Nhận miễn phí tài liệu Chunking
            gồm hơn 300 cụm tiếng Đức.

          </p>

          <Button>

            📥 Tải PDF miễn phí

          </Button>

        </div>

      </div>
    </section>
  );
}