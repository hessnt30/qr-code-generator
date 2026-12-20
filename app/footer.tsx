import Link from "next/link";

export default function Footer() {
  return (
    <footer className="pt-8 flex items-center w-full justify-center pb-8 bg-transparent border-t border-gray-200">
      <p className="text-xs">
        Implemented using{" "}
        <Link
          className="font-semibold underline"
          href={"https://www.npmjs.com/package/qrcode-generator"}
        >
          qrcode-generator
        </Link>
      </p>
    </footer>
  );
}
