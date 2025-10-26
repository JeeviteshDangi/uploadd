// components/features/ChatBox.tsx
"use client";

import React, { useRef } from "react";
import Image from "next/image";

interface ChatBoxProps {
  onFilesSelected?: (files: File[]) => void;
  onInputChange?: (input: string) => void;
}

export default function ChatBox({ onFilesSelected, onInputChange }: ChatBoxProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const openPicker = () => fileInputRef.current?.click();
  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    onFilesSelected?.(files);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onInputChange?.(e.target.value);
  };


  return (
    <section className="mx-auto mt-6 w-full max-w-[862px] px-4 sm:px-0">
      {/* Header */}
      <div className="mb-2">
        <p 
          className="font-semibold"
          style={{
            fontSize: '28px',
            lineHeight: '100%',
            letterSpacing: '0%'
          }}
        >
          <span className="text-[#667BFF]">Hello </span>
          <span className="text-[#DD5BA9]">Ankith,</span>
        </p>
        <h2 
          className="mt-2 font-ibm-plex font-semibold text-gray-800"
          style={{
            fontSize: '28px',
            lineHeight: '100%',
            letterSpacing: '0%'
          }}
        >
          what solution are you looking to create?
        </h2>
      </div>

      {/* Textarea row */}
      <div className="relative mt-6">
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          multiple
          onChange={handleFiles}
          aria-hidden="true"
        />

        {/* Fluid width, responsive min-height, no manual resize */}
        <textarea
          placeholder="Describe your app idea.."
          defaultValue=""
          onChange={handleInputChange}
          className="bg-white shadow-sm pl-6 pr-4 pt-6 pb-12 outline-0 focus:ring-2 focus:ring-indigo-300
                     focus:border-indigo-400 resize-none placeholder-[#C4C4C4] text-black
                     font-ibm-plex font-semibold"
          style={{
            width: '100%',
            height: '214px',
            borderRadius: '30px',
            border: '2px solid #CDD4FE',
            opacity: 1,
            fontSize: '18px',
            lineHeight: '140%',
            letterSpacing: '0%'
          }}
          aria-label="Describe your app idea"
        />

        {/* Attach button at bottom-left inside textarea */}
        <button
          type="button"
          onClick={openPicker}
          className="absolute left-6 bottom-6 inline-flex items-center justify-center
                     text-gray-700 hover:text-gray-900 cursor-pointer
                     focus:outline-none"
          aria-label="Attach files"
          title="Attach files"
        >
          <Image
            src="/images/attach.png"
            alt="Attach files"
            width={20}
            height={20}
            className="w-6"
          />
        </button>
      </div>
    </section>
  );
}
