export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-orange-50 to-white">

      <div className="max-w-5xl text-center">

        <p className="text-orange-600 font-bold tracking-widest uppercase">

          SprachGenies Method

        </p>

        <h1 className="mt-6 text-6xl font-extrabold leading-tight text-gray-900">

          Học tiếng Đức

          <br />

          không phải chăm chỉ hơn.

          <br />

          <span className="text-orange-600">

            Mà thông minh hơn.

          </span>

        </h1>

        <p className="mt-8 text-2xl text-gray-600">

          Deutsch lernen

          <br />

          nicht härter,

          sondern intelligenter.

        </p>

        <div className="mt-12 flex justify-center gap-6">

          <button className="rounded-xl bg-orange-600 px-8 py-4 text-xl text-white hover:bg-orange-700">

            📥 Nhận PDF miễn phí

          </button>

          <button className="rounded-xl border px-8 py-4 text-xl hover:bg-gray-100">

            Xem phương pháp

          </button>

        </div>

      </div>

    </section>
  );
}