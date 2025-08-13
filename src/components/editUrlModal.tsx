import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUrl } from "../api/urlApi";
import { shortUrl } from "../type/type";

interface EditUrlModalProps {
  url: shortUrl;
  onClose: () => void;
}

export default function EditUrlModal({ url, onClose }: EditUrlModalProps) {
  const [newUrl, setNewUrl] = useState(url.orginalUrl);
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: ({
      shortCode,
      newOriginalUrl,
    }: {
      shortCode: string;
      newOriginalUrl: string;
    }) => updateUrl(shortCode, newOriginalUrl),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["urls"] });
      onClose();
    },
    onError: (error: any) => {
      alert("Failed to update link: " + (error?.message || "Unknown error"));
    },
  });

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) {
      alert("Please enter a valid URL");
      return;
    }
    updateMutation.mutate({ shortCode: url.shortCode, newOriginalUrl: newUrl });
  };

  return createPortal(
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-lg shadow-xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-xl hover:text-gray-600"
          disabled={updateMutation.isPending}
        >
          ×
        </button>
        <h2 className="text-xl font-bold mb-4">Edit Link</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Short Code
            </label>
            <div className="bg-gray-50 p-3 rounded border text-gray-600">
              {window.location.origin}/{url.shortCode}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Destination URL
            </label>
            <input
              type="url"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com"
              required
              disabled={updateMutation.isPending}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border px-4 py-2 rounded hover:bg-gray-100 disabled:opacity-50"
              disabled={updateMutation.isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending ? "Updating..." : "Update Link"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
