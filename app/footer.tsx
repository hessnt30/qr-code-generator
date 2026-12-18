import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto flex items-center w-full justify-center mb-8">
      <p className="text-xs">
        Implemented using{" "}
        <Link
          className="font-semibold underline"
          href={"https://www.npmjs.com/package/qrcode-generator"}
        >
          qrcode-generator
        </Link>{" "}
        by
        <Link
          className="font-semibold underline"
          href={"https://www.npmjs.com/~kazuhikoarase"}
        >
          {" "}
          kazuhikoarase
        </Link>
      </p>
    </footer>
  );
}
