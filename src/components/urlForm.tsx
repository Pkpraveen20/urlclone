
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createshortUrl } from "../api/urlApi";
import toast from "react-hot-toast";
import LinkModal from "../components/linkModelPopUp";

export default function UrlForm() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [modalCode, setModalCode] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createshortUrl,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["urls"] });
      toast.success("Short URL created!");
      setModalCode(data.shortCode);
      setOriginalUrl("");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalUrl.trim()) return toast.error("Enter a URL");
    mutation.mutate(originalUrl);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl">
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
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Create your Bitly link
        </button>
      </form>
      {modalCode && (
        <LinkModal shortCode={modalCode} onClose={() => setModalCode(null)} />
      )}
    </div>
  );
}
