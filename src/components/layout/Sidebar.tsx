// components/layout/Sidebar.tsx
"use client";
import { useEffect, useState } from "react";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import Image from "next/image";
import HistoryPanel from "../features/HistoryPanel";
import TokenUsage from "../features/TokenUsage";
import { useAppStore } from "../../store/useAppStore";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const { clearHistory, projects } = useAppStore();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose?.();
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleClearHistory = () => {
    if (showClearConfirm) {
      clearHistory();
      setShowClearConfirm(false);
    } else {
      setShowClearConfirm(true);
      // Auto-hide confirmation after 3 seconds
      setTimeout(() => setShowClearConfirm(false), 3000);
    }
  };

  return (
    <aside
        role="dialog"
        aria-modal={isOpen ? true : undefined}
        aria-label="Sidebar navigation"
        className={`fixed top-0 left-0 h-dvh w-4/5 md:w-64 bg-white text-black shadow-xl z-50
                    transform-gpu transition-transform duration-300 ease-in-out
                    ${isOpen ? "translate-x-0" : "-translate-x-full md:-translate-x-64"}`}
      >
      <div className="p-3 flex items-center justify-between border-b">
        <button
          aria-label="Close sidebar"
          className="p-2 text-gray-600 rounded-md hover:bg-gray-100 transition"
          onClick={onClose}
          title="Collapse"
        >
          <Image
            src="/images/menu-icon.png"
            alt="Close menu"
            width={20}
            height={20}
            className="w-5 h-5"
          />
        </button>
        <div className="text-sm font-semibold text-gray-700">Menu</div>
        <button
          aria-label="Clear history"
          className={`p-2 rounded-md transition cursor-pointer ${
            showClearConfirm 
              ? 'bg-red-100 text-red-600 hover:bg-red-200' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
          onClick={handleClearHistory}
          title={showClearConfirm ? "Click again to confirm" : "Clear all history"}
          disabled={projects.length === 0}
        >
          <FiTrash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center px-4 py-3 border-b">
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 px-3 py-2 border rounded-full text-sm outline-none"
        />
        <FiSearch className="ml-2 text-gray-500" />
      </div>

      {/* Clear History Confirmation */}
      {showClearConfirm && (
        <div className="mx-4 mb-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center gap-2">
            <FiTrash2 className="w-4 h-4 text-red-600" />
            <span className="text-sm text-red-700 font-medium">Clear all history?</span>
          </div>
          <p className="text-xs text-red-600 mt-1">Click the trash icon again to confirm</p>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        <HistoryPanel variant="sidebar" />
      </div>

      <div className="border-t">
        <TokenUsage variant="sidebar" showUpgrade={true} />
      </div>
    </aside>
  );
}
