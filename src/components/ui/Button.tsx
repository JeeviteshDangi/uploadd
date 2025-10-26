// components/ui/Button.tsx
"use client";
import { ReactNode } from "react";
import Image from "next/image";

interface ButtonProps {
  onClick: () => void;
  children: ReactNode;
  icon?: string;
  iconAlt?: string;
  variant?: "primary" | "secondary" | "generate";
  className?: string;
  ariaLabel?: string;
}

export default function Button({ 
  onClick, 
  children, 
  icon, 
  iconAlt = "Icon",
  variant = "primary",
  className = "",
  ariaLabel
}: ButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "generate":
        return {
          background: 'linear-gradient(90deg, #CDD4FE 0%, #DFE4FA 100%)',
          borderRadius: '25px'
        };
      case "secondary":
        return {
          background: '#C7D0FF',
          borderRadius: '25px'
        };
      default:
        return {
          background: '#C7D0FF',
          opacity: 0.6,
          borderRadius: '50px'
        };
    }
  };

  const getIconContainerStyles = () => {
    switch (variant) {
      case "generate":
        return "grid place-items-center w-8 h-8 rounded-full text-gray-700";
      case "secondary":
        return "grid place-items-center w-8 h-8 rounded-full bg-indigo-200/70 text-indigo-700";
      default:
        return "grid place-items-center w-8 h-8 rounded-full bg-indigo-200/70 text-indigo-700";
    }
  };

  const getDefaultIcon = () => {
    if (variant === "secondary") {
      return (
        <svg className="w-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      );
    }
    return null;
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 md:gap-3 
                 h-[68px] px-3 md:px-5
                 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-300 transition
                 cursor-pointer
                 ${className}`}
      style={getVariantStyles()}
      aria-label={ariaLabel}
    >
      {(icon || getDefaultIcon()) && (
        <span className={getIconContainerStyles()}>
          {icon ? (
            <Image
              src={icon}
              alt={iconAlt}
              width={20}
              height={20}
              priority
              className=""
            />
          ) : (
            getDefaultIcon()
          )}
        </span>
      )}
      <span 
        className="font-semibold text-black"
        style={{
          fontSize: '22px',
          lineHeight: '100%',
          letterSpacing: '0%'
        }}
      >
        {children}
      </span>
    </button>
  );
}
