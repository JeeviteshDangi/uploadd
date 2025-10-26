// components/features/ModificationInput.tsx
"use client";
import { useState } from "react";
import Image from "next/image";
import { useAppStore } from "../../store/useAppStore";
import { useWebSocket } from "../../lib/websocket";
import { generateMockOutput } from "../../lib/api";

interface ModificationInputProps {
  className?: string;
}

export default function ModificationInput({ className = "" }: ModificationInputProps) {
  const [modification, setModification] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { currentJob, user, addModification, updateModification, updateOutput } = useAppStore();
  const { sendModification } = useWebSocket();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!modification.trim() || !currentJob || !user) {
      return;
    }

    if (currentJob.status !== 'completed') {
      return;
    }

    setIsProcessing(true);

    try {
      // Create modification entry
      const modificationId = `mod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const newModification = {
        id: modificationId,
        jobId: currentJob.id,
        timestamp: new Date().toISOString(),
        originalPrompt: currentJob.prompt,
        modification: modification.trim(),
        thinkingProcess: [
          "Analyzing the requested modification...",
          "Understanding the current implementation...",
          "Planning the changes needed...",
          "Generating updated code..."
        ],
        status: 'processing' as const
      };

      addModification(newModification);

      // Send modification via WebSocket
      sendModification(currentJob.id, modification.trim());
      
      setTimeout(() => {
        updateModification(modificationId, { 
          thinkingProcess: [
            "Analyzing the requested modification...",
            "Understanding the current implementation...",
            "Planning the changes needed...",
            "Generating updated code...",
            "Applying modifications to the existing codebase...",
            "Updating UI components and styling...",
            "Processing changes...",
            "Finalizing the updated application..."
          ]
        });
      }, 2000);

      // Generate new output based on modification
      setTimeout(async () => {
        try {
          const modifiedPrompt = `${currentJob.prompt}\n\nAdditional requirements: ${modification.trim()}`;
          const newOutput = generateMockOutput(modifiedPrompt, currentJob.techStack);
          
          updateModification(modificationId, {
            status: 'completed',
            output: newOutput
          });

          // Update the main output
          updateOutput(newOutput);
        } catch (error) {
          updateModification(modificationId, {
            status: 'failed'
          });
        }
      }, 4000);
      
      // Clear input
      setModification("");
    } catch (error) {
      // Handle error silently
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className={`bg-white/80 backdrop-blur-sm shadow-sm border-2 border-gray-200 flex items-center gap-2 p-2 ${className}`}>
      <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-2">
        <input
          type="text"
          value={modification}
          onChange={(e) => setModification(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="changes you want to make!"
          disabled={isProcessing || !currentJob || currentJob.status !== 'completed'}
          className="flex-1 px-4 py-4 outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 text-gray-700 placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            fontSize: '16px',
            lineHeight: '100%',
            letterSpacing: '0%'
          }}
        />
        
        {/* Attach Icon */}
        <button 
          type="button"
          disabled={isProcessing}
          className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Image
            src="/images/attach.png"
            alt="Attach"
            width={20}
            height={20}
            className="w-5 h-5"
          />
        </button>

        {/* Send Button */}
        <button 
          type="submit"
          disabled={isProcessing || !modification.trim() || !currentJob || currentJob.status !== 'completed'}
          className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
            </svg>
          )}
        </button>
      </form>

      {/* Status Indicator */}
      {currentJob && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          {currentJob.status === 'completed' && (
            <div className="flex items-center gap-1 text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Ready for modifications
            </div>
          )}
          {currentJob.status === 'processing' && (
            <div className="flex items-center gap-1 text-blue-600">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              Processing...
            </div>
          )}
          {currentJob.status === 'failed' && (
            <div className="flex items-center gap-1 text-red-600">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              Generation failed
            </div>
          )}
        </div>
      )}
    </div>
  );
}
