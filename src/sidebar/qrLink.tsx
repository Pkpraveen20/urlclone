import { useEffect } from "react";
import { useAuthStore } from "../auth/useAuthStore";
import { useNavigate } from "@tanstack/react-router";
import Sidebar from "../components/sidebar";
import Topbar from "../components/topbar";
import QrTable from "../components/qrTable";

export default function Qrlink() {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate({ to: "/login" });
    }
  }, [user, navigate]);

  if (!user) {
    return null; 
  }

  return (
    <div className="flex min-h-screen text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <div className="flex flex-1">
          <main className="flex-1 bg-gray-50 p-8 flex items-center justify-center">
            <div className="w-full max-w-3xl">
              <QrTable />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
