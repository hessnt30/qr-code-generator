"use client";
// https://www.npmjs.com/package/qrcode-generator

import Script from "next/script";
import qrcode from "qrcode-generator";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [url, setUrl] = useState<string>("");
  const qrRef = useRef<HTMLDivElement>(null);

  function createAndDisplayQRCode(data?: string) {
    const typeNumber: TypeNumber = 4;
    const errorCorrectionLevel: ErrorCorrectionLevel = "L";
    var qr = qrcode(typeNumber, errorCorrectionLevel);
    qr.addData(data || url);
    qr.make();
    if (qrRef.current) {
      qrRef.current.innerHTML = qr.createImgTag();
    }
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createAndDisplayQRCode();
  };

  useEffect(() => {
    createAndDisplayQRCode("http://localhost:3000");
  });

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-transparent font-sans h-full">
      <main>
        <Script type="text/javascript" src="qrcode.js"></Script>
        <div className="flex items-center justify-center">
          <div id="placeHolder" className="mb-2" ref={qrRef}></div>
        </div>
        <form onSubmit={(e) => onSubmit(e)} className="flex gap-2">
          <input
            type="text"
            className="border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-300 ring-offset-2"
            placeholder="https://example.com..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button
            className="bg-blue-500 rounded text-white px-2 py-1 cursor-pointer transition-colors hover:bg-blue-600 disabled:bg-blue-700 disabled:text-blue-300 disabled:cursor-not-allowed"
            type="submit"
            disabled={url.length === 0}
          >
            Create
          </button>
        </form>
      </main>
    </div>
  );
}
