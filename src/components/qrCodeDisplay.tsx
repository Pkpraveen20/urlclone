import { QRCodeCanvas } from "qrcode.react";
import { useRef } from "react";

export default function QrCodeDisplay({ url }: { url: string }) {
  const qrRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (qrRef.current) {
      const canvas = qrRef.current.querySelector("canvas");
      if (canvas) {
        const link = document.createElement("a");
        link.download = `qr-code-${url.replace(/[^a-zA-Z0-9]/g, "-")}.png`;
        link.href = canvas.toDataURL();
        link.click();
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div ref={qrRef}>
        <QRCodeCanvas value={url} size={180} />
      </div>
      <div className="text-center space-y-2">
        <a
          href={url}
          className="text-blue-600 underline break-all text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          {url}
        </a>
        <div>
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
          >
            Download QR Code
          </button>
        </div>
      </div>
    </div>
  );
}
