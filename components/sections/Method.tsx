import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
import { methods } from "@/data/methods";

export default function Method() {
  return (
    <section
      id="method"
      className="bg-gray-50 py-28"
    >
      <div className="mx-auto max-w-7xl px-8">

        <SectionTitle
          badge="SprachGenies Method"
          title="Phương pháp học ngoại ngữ"
          subtitle="Học thông minh hơn • Có hệ thống hơn • Hiệu quả hơn"
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {methods.map((item) => (
            <Card key={item.title}>

              <div className="text-5xl">
                {item.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {item.description}
              </p>

            </Card>
          ))}

        </div>

      </div>
    </section>
  );
}