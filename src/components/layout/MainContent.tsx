// components/layout/MainContent.tsx
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import { useWebSocket } from "../../lib/websocket";
import { createRun, trackTokenUsage } from "../../lib/api";

import { ChatBox, GenerateWithAI, NewWorkspace, Choose } from "../features";

export default function MainContent() {
  const [selectedTechStack, setSelectedTechStack] = useState<string | null>("react");
  const [userInput, setUserInput] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  const router = useRouter();
  
  const { createNewJob, setCurrentJob, setCurrentProject } = useAppStore();
  const { connect, startJobProcessing } = useWebSocket();

  // Connect to WebSocket on component mount
  useEffect(() => {
    connect();
  }, []); // Remove connect from dependencies to prevent infinite loops

  const handleTechStackSelect = (option: string) => {
    setSelectedTechStack(option);
  };

  const handleGenerate = async () => {
    if (!selectedTechStack || !userInput.trim()) {
      return;
    }


    setIsGenerating(true);

    try {
      // Create job in store
      const jobId = await createNewJob(userInput.trim(), selectedTechStack);
      
      // Create job via API
      const { jobId: apiJobId } = await createRun(userInput.trim(), selectedTechStack, "anonymous");
      
      // Track token usage
      const inputTokens = Math.floor(userInput.length / 4);
      await trackTokenUsage(inputTokens, 0);
      
      // Start real-time processing
      startJobProcessing(jobId, userInput.trim(), selectedTechStack);
      
      // Navigate to output page
      const params = new URLSearchParams({
        input: userInput.trim(),
        tech: selectedTechStack,
        jobId: jobId
      });
      router.push(`/output?${params.toString()}`);
      
    } catch (error) {
      // Handle error silently
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <main className="px-3 sm:px-4 pt-16 bg-transparent">
      <div className="mx-auto w-full max-w-[862px] bg-transparent">
        <ChatBox onInputChange={setUserInput} />

        {/* Generate button - right aligned with textarea */}
        <div className="mt-8 flex justify-end">
          <GenerateWithAI onClick={handleGenerate} isLoading={isGenerating} />
        </div>

        {/* New workspace and Choose buttons - left and right aligned with textarea */}
        <div className="mt-10 flex justify-between items-center">
          <NewWorkspace onClick={() => {}} />
          <Choose 
            onSelect={handleTechStackSelect}
            selectedOption={selectedTechStack}
          />
        </div>
      </div>
    </main>
  );
}
