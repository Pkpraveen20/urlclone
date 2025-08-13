import { shortUrl } from "../type/type";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUrls, deleteUrl } from "../api/urlApi";
import { useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import EditUrlModal from "./editUrlModal";
import {
  faCopy,
  faPen,
  faShareNodes,
  faTrash,
  faQrcode,
} from "@fortawesome/free-solid-svg-icons";
import QrCodeDisplay from "./qrCodeDisplay";

export default function QrTable() {
  const { data = [] } = useQuery({ queryKey: ["urls"], queryFn: getUrls });
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const queryClient = useQueryClient();
  const [showDropdown, setShowDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [editingUrl, setEditingUrl] = useState<shortUrl | null>(null);
  const [viewLink, setViewLink] = useState<string | null>(null);

  const deleteMutation = useMutation({
    mutationFn: deleteUrl,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["urls"] });
    },
  });
  const handleEdit = (url: shortUrl) => {
    setEditingUrl(url);
  };

  const handleCopy = (shortUrl: string) => {
    navigator.clipboard.writeText(shortUrl);
    alert("Short URL copied!");
  };

  const handleShare = (shortUrl: string) => {
    alert(`Share: ${shortUrl}`);
  };

  const handleDelete = (url: shortUrl) => {
    if (window.confirm("Are you sure you want to delete this link?")) {
      deleteMutation.mutate(url.shortCode);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Qr Links</h1>
      <div className="flex justify-left mb-4">
        <input
          type="text"
          placeholder="🔍 Search links..."
          className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 w-80"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {data
        .filter((url: shortUrl) => {
          const search = searchQuery.toLowerCase();
          return (
            url.orginalUrl?.toLowerCase().includes(search) ||
            url.shortCode?.toLowerCase().includes(search)
          );
        })
        .map((url: shortUrl) => {
          const shortUrlFull = `${window.location.origin}/${url.shortCode}`;
          return (
            <div
              key={url.shortCode}
              className="bg-white border rounded-lg shadow-sm p-6 flex flex-col md:flex-row md:items-center gap-4"
            >
              <div className="flex-shrink-0">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?data=https://www.google.com/s2/favicons?domain_url=google.com"
                  alt="favicon"
                  className="w-10 h-10 full border"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div
                  className="font-semibold text-lg text-gray-800 truncate"
                  title={url.orginalUrl}
                >
                  {url.orginalUrl?.replace(/https?:\/\//, "") || "Untitled"}
                </div>
                <a
                  href={shortUrlFull}
                  className="text-blue-600 underline break-all text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {shortUrlFull}
                </a>
                <div className="text-xs text-gray-500 mt-1">
                  Created: {new Date(url.createAt).toLocaleDateString()}{" "}
                  {new Date(url.createAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <div className="relative" ref={dropdownRef}>
                  <button
                    className="px-4 py-2 bg-white-100 text-center text-2xl font-bold "
                    onClick={() =>
                      setShowDropdown
                      (
                        showDropdown === url.shortCode ? null : url.shortCode
                      )
                    }
                    title="More"
                    type="button"
                  >
                    ...
                  </button>
                  {showDropdown === url.shortCode && (
                    <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-10 flex flex-col">
                      <button
                        className="px-4 py-2 text-left hover:bg-gray-100  border-b"
                        onClick={() => handleShare(shortUrlFull)}
                        // title="Share"
                      >
                        <FontAwesomeIcon icon={faShareNodes} />
                        Share
                      </button>

                      <button
                        className="px-4 py-2 text-left hover:bg-gray-100  border-b"
                        onClick={() => handleEdit(url)}
                        // title="Edit"
                      >
                        <FontAwesomeIcon icon={faPen} />
                        Edit
                      </button>
                      <button
                        className="px-4 py-2 text-left hover:bg-gray-100  border-b"
                        onClick={() => handleCopy(shortUrlFull)}
                        // title="Copy"
                      >
                        <FontAwesomeIcon icon={faCopy} />
                        Copy
                      </button>

                      <button
                        className="px-4 py-2 text-left hover:bg-gray-100  border-b"
                        onClick={() => handleDelete(url)}
                        // title="Delete"
                        disabled={
                          deleteMutation.isPending &&
                          deleteMutation.variables === url.shortCode
                        }
                      >
                        <FontAwesomeIcon icon={faTrash} />

                        {deleteMutation.isPending &&
                        deleteMutation.variables === url.shortCode
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                      <button
                        className="px-4 py-2 text-left hover:bg-gray-100"
                        onClick={() => {
                          setShowDropdown(null);
                          setQrUrl(shortUrlFull);
                        }}
                      >
                        <FontAwesomeIcon icon={faQrcode} className="mr-2" />
                        View QR
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

      {editingUrl && (
        <EditUrlModal url={editingUrl} onClose={() => setEditingUrl(null)} />
      )}
      {qrUrl && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 relative">
            <button
              onClick={() => setQrUrl(null)}
              className="absolute top-3 right-3 text-xl hover:text-gray-600"
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-4">QR Code</h2>
            <QrCodeDisplay url={qrUrl} />
          </div>
        </div>
      )}
      {viewLink && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 relative min-w-[300px]">
            <button
              onClick={() => setViewLink(null)}
              className="absolute top-3 right-3 text-xl hover:text-gray-600"
            >
              ×
            </button>
            <h2 className="text-xl font-bold mb-4">Short Link</h2>
            <a
              href={viewLink}
              className="text-blue-600 underline break-all"
              target="_blank"
              rel="noopener noreferrer"
            >
              {viewLink}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
