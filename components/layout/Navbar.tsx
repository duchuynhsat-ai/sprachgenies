export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-600 font-bold text-white">
            SG
          </div>

          <div>
            <h1 className="text-xl font-bold text-orange-600">
              SprachGenies
            </h1>

            <p className="text-xs text-gray-500">
              Learn Smarter
            </p>
          </div>
        </a>

        {/* Menu */}
        <nav className="hidden gap-8 lg:flex">

          <a href="#about">Giới thiệu</a>

          <a href="#method">Phương pháp</a>

          <a href="#chunking">Chunking</a>

          <a href="#blog">Blog</a>

          <a href="#journey">Hành trình</a>

          <a href="#contact">Liên hệ</a>

        </nav>

        {/* Right */}
        <div className="flex items-center gap-4">

          <button className="rounded-lg border px-4 py-2">
            VI | DE
          </button>

          <button className="rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">
            📥 Nhận PDF
          </button>

        </div>

      </div>
    </header>
  );
}