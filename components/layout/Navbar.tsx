import Logo from "./Logo";
import Navigation from "./Navigation";
import Button from "../shared/Button";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-3">

        <Logo />

        <Navigation />

        <div className="flex items-center gap-4">

          <button className="rounded-xl border border-gray-300 px-4 py-2 hover:bg-gray-100 transition">
            🌍 VI | DE
          </button>

          <Button
            href="/courses"
            variant="primary"
          >
            🚀 Bắt đầu học
          </Button>

        </div>

      </div>
    </header>
  );
}