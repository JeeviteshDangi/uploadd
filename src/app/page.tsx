// app/page.tsx
"use client";
import { useState } from "react";
import { Navbar, Sidebar, MainContent } from "../components";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="min-h-screen overflow-x-hidden"
      style={{
        background: 'linear-gradient(180deg, #EAE9FE 0%, #F8EDF7 100%)'
      }}
    >
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />

      <Sidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />

      {/* Click outside to close sidebar on mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="px-3 sm:px-4 bg-transparent">
        <div className="mx-auto w-full max-w-[862px] bg-transparent">
          <MainContent />
        </div>
      </div>
    </div>
  );
}
