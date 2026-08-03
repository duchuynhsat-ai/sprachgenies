import Image from "next/image";

type Props = {
  item: {
    title: string;
    description: string;
    pages: number;
    chunks: number;
    level: string;
    pdf: string;
    cover: string;
    free: boolean;
  };
};

export default function LibraryCard({ item }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="relative h-72 w-full">
        <Image
          src={item.cover}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6">

        {item.free && (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
            FREE
          </span>
        )}

        <h3 className="mt-4 text-2xl font-bold">
          {item.title}
        </h3>

        <p className="mt-3 text-gray-600">
          {item.description}
        </p>

        <div className="mt-5 space-y-2 text-sm">

          <p>📄 {item.pages} trang</p>

          <p>🧩 {item.chunks} Chunk</p>

          <p>🎯 {item.level}</p>

        </div>

        <a
          href={item.pdf}
          download
          className="mt-6 block rounded-xl bg-orange-500 py-3 text-center font-semibold text-white transition hover:bg-orange-600"
        >
          📥 Tải miễn phí
        </a>

      </div>

    </div>
  );
}