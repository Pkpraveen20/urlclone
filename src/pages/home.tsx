import { useState, useEffect } from "react";
import { useAuthStore } from "../auth/useAuthStore";
import { useNavigate } from "@tanstack/react-router";
import UrlForm from "../components/urlForm";
import Sidebar from "../components/sidebar";
import Topbar from "../components/topbar";
import { Upgradebox } from "../components/upgragebox";
import { Pagecard } from "../components/pagecard";
import { GettingStarted } from "../components/gettingStarted";
import QrCodeForm from "../components/qrCodeForm";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink, faQrcode } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"short" | "qr">("short");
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
          <main className="flex-1 bg-gray-50 p-8">
            <h2 className="text-2xl font-semibold mb-4">
              Your Connections Platform
            </h2>
            <Upgradebox />
            <div className="bg-white border p-6 rounded-lg shadow-sm w-full max-w-3xl mb-8">
              <div className="flex justify-between items-center mb-4">
                <div className="text-lg font-bold">Quick create</div>
                <div className="flex gap-4">
                  <button
                    onClick={() => setActiveTab("short")}
                    className={`px-3 py-1 border rounded ${
                      activeTab === "short"
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-500"
                    }`}
                  >
                    <FontAwesomeIcon icon={faLink} />
                    Short link
                  </button>
                  <button
                    onClick={() => setActiveTab("qr")}
                    className={`px-3 py-1 border rounded ${
                      activeTab === "qr"
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-500"
                    }`}
                  >
                    <FontAwesomeIcon icon={faQrcode} />
                    QR Code
                  </button>
                </div>
              </div>

              <div className="text-m font mb-4">
                {activeTab === "short"
                  ? "You can create 4 more short links this month."
                  : "You can create 1 more short links this month."}
              </div>
              <div className="text-lt font-semibold">
                Enter your destination URL
              </div>
              <br />

              <AnimatePresence mode="wait">
                {activeTab === "short" ? (
                  <motion.div
                    key="short"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                  >
                    <UrlForm />
                  </motion.div>
                ) : (
                  <motion.div
                    key="qr"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                  >
                    <QrCodeForm />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* <Pagecard /> */}
            <GettingStarted />
            {/* <div className="mt-8">
              {activeTab === "short" ? <UrlTable /> : <QrTable />}
            </div> */}
          </main>

          <aside className="w-[320px] border-l bg-white p-6 hidden lg:block">
            {/* <Upgradebox /> */}
            <Pagecard />
            {/* <GettingStarted /> */}
          </aside>
        </div>
      </div>
    </div>
  );
}
