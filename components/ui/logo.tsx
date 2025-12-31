import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex" aria-label="Cruip">
      <Image
        src="/Screenshot from 2025-12-28 14-10-51.svg"
        alt="Weleba Logo"
        width={28}
        height={28}
        priority
      />
    </Link>
  );
}
