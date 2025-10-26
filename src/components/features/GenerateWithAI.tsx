// components/features/GenerateWithAI.tsx
"use client";
import { Button } from "../ui";

interface GenerateWithAIProps {
  onClick: () => void;
  isLoading?: boolean;
}

export default function GenerateWithAI({ onClick, isLoading = false }: GenerateWithAIProps) {
  return (
    <Button
      onClick={onClick}
      variant="generate"
      icon={isLoading ? undefined : "/images/wand.png"}
      iconAlt="Generate"
      ariaLabel="Generate with AI"
      className={isLoading ? "opacity-75 cursor-not-allowed" : ""}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
          Generating...
        </div>
      ) : (
        "Generate with AI"
      )}
    </Button>
  );
}
