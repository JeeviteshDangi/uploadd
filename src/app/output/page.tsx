// app/output/page.tsx
"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar, Sidebar } from "../../components";
import OutputContent from "../../components/features/OutputContent";

export default function OutputPage() {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  
  // Get user input and selected tech stack from URL params
  const userInput = searchParams.get('input') || '';
  const selectedTech = searchParams.get('tech') || '';
  const projectId = searchParams.get('projectId') || '';
  const jobId = searchParams.get('jobId') || '';
  const fromHistory = searchParams.get('fromHistory') === 'true';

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

      <div className="ps-6 pt-4 h-screen bg-transparent overflow-hidden">
        <div className="w-full bg-transparent h-full">
          <OutputContent 
            userInput={userInput} 
            selectedTech={selectedTech} 
            projectId={projectId}
            jobId={jobId}
            fromHistory={fromHistory}
          />
        </div>
      </div>
    </div>
  );
}
