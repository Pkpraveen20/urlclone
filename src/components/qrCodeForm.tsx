import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createshortUrl } from "../api/urlApi";
import toast from "react-hot-toast";
import QrCodeDisplay from "./qrCodeDisplay";

export default function QrCodeForm() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [generatedShortUrl, setGeneratedShortUrl] = useState<string | null>(
    null
  );
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createshortUrl,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["urls"] });
      toast.success("QR Code generated!");
      const shortUrlFull = `${window.location.origin}/${data.shortCode}`;
      setGeneratedShortUrl(shortUrlFull);
      setOriginalUrl("");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalUrl.trim()) return toast.error("Enter a URL");
    mutation.mutate(originalUrl);
  };

  const handleGenerateNew = () => {
    setGeneratedShortUrl(null);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl">
      {!generatedShortUrl ? (
        <form onSubmit={handleSubmit} className="flex gap-4">
          <input
            type="url"
            className="flex-1 border px-4 py-2 rounded"
            placeholder="https://example.com/my-long-url"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Generating..." : "Generate QR"}
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">QR Code Generated!</h3>
            <button
              onClick={handleGenerateNew}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
            >
              Generate New QR
            </button>
          </div>
          <QrCodeDisplay url={generatedShortUrl} />
        </div>
      )}
    </div>
  );
}
