import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="h-16 border-b border-gray-300 bg-transparent">
      <nav className="flex items-center justify-center h-full ">
        <Link
          href="https://nick-hess.com"
          className="flex gap-2 hover:bg-gray-100 px-2 py-1 rounded transition-colors"
        >
          <Image
            src={"/android-chrome-512x512.png"}
            alt="Nick Hess image"
            width={32}
            height={32}
          />
          <h1 className="font-semibold text-2xl">Nick Hess</h1>
        </Link>
      </nav>
    </div>
  );
}
