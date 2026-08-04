import Link from "next/link";

const menu = [
  {
    name: "Trang chủ",
    href: "/",
  },
  {
    name: "Giới thiệu",
    href: "/about",
  },
  {
    name: "Khóa học",
    href: "/courses",
  },
  {
    name: "Thư viện",
    href: "/library",
  },
  {
    name: "Blogs",
    href: "/blogs",
  },
  {
    name: "Videos",
    href: "/videos",
  },
  {
    name: "Liên hệ",
    href: "/contact",
  },
];

export default function Navigation() {
  return (
    <nav className="hidden lg:flex items-center gap-8">
      {menu.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="font-medium transition hover:text-orange-600"
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}