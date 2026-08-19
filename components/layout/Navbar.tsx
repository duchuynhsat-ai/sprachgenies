"use client";

import Link from "next/link";
import Logo from "./Logo";
import Navigation from "./Navigation";
import Button from "../shared/Button";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-[9999] w-full border-b border-gray-200 bg-white shadow-sm">

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 md:px-8">

        {/* LOGO */}
        <Logo />

        {/* ================= DESKTOP ================= */}
        <div className="hidden xl:flex items-center gap-8">

          <Navigation />

          <div className="flex items-center gap-4">

            <button
              type="button"
              className="rounded-lg border border-gray-300 px-4 py-2"
            >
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

        {/* ================= MOBILE / TABLET ================= */}
        <div className="flex items-center gap-3 xl:hidden">

          {/* LANGUAGE */}
          <button
            type="button"
            className="flex h-12 items-center rounded-lg border border-gray-300 bg-white px-3 text-sm"
          >
            🌍 VI | DE
          </button>

          {/* MOBILE MENU */}
          <details className="relative">

            <summary
              className="flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-lg border border-gray-300 bg-white text-2xl"
              aria-label="Mở menu"
            >
              ☰
            </summary>

            {/* MENU */}
            <div className="absolute right-0 top-[60px] w-[280px] rounded-xl border border-gray-200 bg-white p-5 shadow-2xl">

              <nav className="flex flex-col">

                <Link
                  href="/"
                  className="border-b py-4 text-lg"
                >
                  Trang chủ
                </Link>

                <Link
                  href="/about"
                  className="border-b py-4 text-lg"
                >
                  Giới thiệu
                </Link>

                <Link
                  href="/courses"
                  className="border-b py-4 text-lg"
                >
                  Khóa học
                </Link>

                <Link
                  href="/library"
                  className="border-b py-4 text-lg"
                >
                  Thư viện
                </Link>

                <Link
                  href="/blogs"
                  className="border-b py-4 text-lg"
                >
                  Blogs
                </Link>

                <Link
                  href="/videos"
                  className="border-b py-4 text-lg"
                >
                  Videos
                </Link>

                <Link
                  href="/contact"
                  className="border-b py-4 text-lg"
                >
                  Liên hệ
                </Link>

                <Link
                  href="/courses"
                  className="mt-5 rounded-lg bg-orange-500 px-5 py-3 text-center text-lg font-semibold text-white"
                >
                  🚀 Bắt đầu học
                </Link>

              </nav>

            </div>

          </details>

        </div>

      </div>

    </header>
  );
}