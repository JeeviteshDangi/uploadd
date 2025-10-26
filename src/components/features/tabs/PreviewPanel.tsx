// components/features/tabs/PreviewPanel.tsx
"use client";
import { useEffect, useState } from "react";
import { useAppStore } from "../../../store/useAppStore";

export default function PreviewPanel() {
  const { output, currentJob } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (currentJob && !output.preview) {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 2000);
    }
  }, [currentJob, output.preview]);

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading preview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="h-full p-6 overflow-y-auto">
        {output.preview ? (
          <div 
            dangerouslySetInnerHTML={{ __html: output.preview }}
            className="h-full"
          />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 text-gray-300">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </div>
              <p className="text-gray-600 mb-2">Preview will appear here</p>
              <p className="text-sm text-gray-400">
                Generate your application to see the live preview
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
