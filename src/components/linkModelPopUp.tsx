import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "@tanstack/react-router";

interface LinkModalProps {
  shortCode: string;
  onClose: () => void;
}

export default function LinkModal({ shortCode, onClose }: LinkModalProps) {
  const navigate = useNavigate();
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-lg shadow-xl p-6 text-center relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-xl">
          ×
        </button>
        <h2 className="text-xl font-bold mb-4">Your link is ready! 🎉</h2>
        <div className="bg-blue-50 text-blue-700 p-4 rounded-md mb-4">
          <a
            href={`/${shortCode}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-blue-600 underline text-lg"
          >
            {window.location.origin}/{shortCode}
          </a>
        </div>
        <div className="flex justify-center gap-4">
          <button
            onClick={() =>
              navigator.clipboard.writeText(
                `${window.location.origin}/${shortCode}`
              )
            }
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Copy link
          </button>
          <button
            className="border px-4 py-2 rounded hover:bg-gray-100"
            onClick={() => navigate({ to: "/links" })}
          >
            View link details
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
