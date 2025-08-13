import { useState } from "react";
import { useAuthStore } from "../auth/useAuthStore";
import { useNavigate } from "@tanstack/react-router";

export default function TopBar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <div className="flex justify-end items-center px-2 py-2 border-b bg-white gap-4">
      {/* <div className="flex justify-left mb-4"> */}
      <input
        type="text"
        placeholder="🔍 Search QR codes..."
        className="px-3 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 "
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {/* </div> */}
      {user && (
        <div className="text-sm text-gray-600">
          Welcome, <span className="font-medium">{user.username}</span>
        </div>
      )}
      <div>
        <button className="text-sm text-black-600 border px-3 py-1 rounded bg-blue hover:bg-green-500">
          Upgrade
        </button>
      </div>
      <button
        onClick={handleLogout}
        className="text-sm text-black-600 border px-3 py-1 rounded hover:bg-red-500"
      >
        Logout
      </button>
    </div>
  );
}
