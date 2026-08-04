import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center mr-10"
    >
      <Image
        src="/logo.png"
        alt="SprachGenies"
        width={170}
        height={55}
        priority
      />
    </Link>
  );
}