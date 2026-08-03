import { library } from "@/data/library";
import LibraryCard from "@/components/ui/LibraryCard";

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <h1 className="text-5xl font-bold">
            📚 SprachGenies Bibliothek
          </h1>

          <p className="mt-4 text-gray-600">
            Tải miễn phí các tài liệu Chunking của SprachGenies.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {library.map((item) => (
            <LibraryCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </div>
    </main>
  );
}