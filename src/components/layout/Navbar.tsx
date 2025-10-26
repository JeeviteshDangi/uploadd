// components/layout/Navbar.tsx
"use client";
import Image from "next/image";
import TokenUsage from "../features/TokenUsage";

interface NavbarProps {
  isOpen: boolean;
  setIsOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
}

export default function Navbar({ isOpen, setIsOpen }: NavbarProps) {
  return (
    <nav className="relative flex items-center justify-between px-3 sm:px-8 py-3 sm:py-4">
      <button
        className="p-2 sm:p-3 text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900 transition"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        <Image
          src="/images/menu-icon.png"
          alt="Menu"
          width={35}
          height={35}
          className=""
        />
      </button>

      <div className="absolute left-1/2 -translate-x-1/2 text-black pointer-events-none select-none font-paytone font-black text-2xl text-logo">
        LOGO
      </div>

      <div className="flex items-center gap-2 sm:gap-3 ml-auto">
        {/* Token Usage - only show on larger screens */}
        <div className="hidden md:block">
          <TokenUsage variant="compact" />
        </div>
        
        {/* Help Button */}
        <button 
          className="rounded-[25px] shadow-custom opacity-100 flex items-center justify-center cursor-pointer" 
          style={{
            width: '70px',
            height: '68px',
            background: 'linear-gradient(90deg, #CDD4FE 0%, #F8EDF7 100%)',
            boxShadow: '0px 4px 4px 0px #00000040'
          }}
          aria-label="Help"
        >
          <Image
            src="/images/help.png"
            alt="Help"
            width={30}
            height={30}
            className="w-7 h-7 sm:w-8 sm:h-8"
          />
        </button>
      </div>
    </nav>
  );
}
