// components/features/OutputContent.tsx
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useAppStore } from "../../store/useAppStore";
import { useWebSocket } from "../../lib/websocket";
import { getResult, getLogs } from "../../lib/api";
import DeployButton from "./DeployButton";
import ModificationInput from "./ModificationInput";
import ModificationHistory from "./ModificationHistory";
import PreviewPanel from "./tabs/PreviewPanel";
import ConsolePanel from "./tabs/ConsolePanel";
import WorkflowPanel from "./tabs/WorkflowPanel";
import CodeViewer from "./tabs/CodeViewer";

interface OutputContentProps {
  userInput: string;
  selectedTech: string;
  projectId?: string;
  jobId?: string;
  fromHistory?: boolean;
}

export default function OutputContent({ userInput, selectedTech, projectId, jobId, fromHistory }: OutputContentProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'workflow' | 'console' | 'code'>('preview');
  
  const { 
    currentJob, 
    currentProject, 
    output, 
    logs, 
    modifications,
    setCurrentJob, 
    setCurrentProject,
    setActiveTab: setStoreActiveTab
  } = useAppStore();
  
  const { connect, startJobProcessing } = useWebSocket();

  // Connect to WebSocket on mount
  useEffect(() => {
    connect();
  }, []); // Remove connect from dependencies to prevent infinite loops

  // Sync local tab state with store
  useEffect(() => {
    setStoreActiveTab(activeTab);
  }, [activeTab, setStoreActiveTab]);

  // Load existing job data if available
  useEffect(() => {
    if (userInput && selectedTech && !currentJob) {
      if (fromHistory && projectId) {
        // Coming from history - use existing project and job data
        const store = useAppStore.getState();
        const existingProject = store.projects.find(p => p.id === projectId);
        const existingJob = store.jobs.find(j => j.id === jobId || j.projectId === projectId);
        
        if (existingProject) {
          setCurrentProject(existingProject);
        }
        
        if (existingJob) {
          setCurrentJob(existingJob);
        } else {
          // Create a completed job if none exists
          const mockJob = {
            id: jobId || `job_${Date.now()}`,
            projectId: projectId,
            prompt: userInput,
            techStack: selectedTech,
            status: 'completed' as const,
            progress: 100,
            tokensUsed: Math.floor(userInput.length / 4),
            createdAt: new Date().toISOString(),
            completedAt: new Date().toISOString()
          };
          setCurrentJob(mockJob);
        }

        loadMockOutput(userInput, selectedTech);
      } else {
        const mockJob = {
          id: `job_${Date.now()}`,
          projectId: `project_${Date.now()}`,
          prompt: userInput,
          techStack: selectedTech,
          status: 'completed' as const,
          progress: 100,
          tokensUsed: Math.floor(userInput.length / 4),
          createdAt: new Date().toISOString(),
          completedAt: new Date().toISOString()
        };

        const mockProject = {
          id: mockJob.projectId,
          name: userInput.slice(0, 50) + (userInput.length > 50 ? '...' : ''),
          description: userInput,
          techStack: selectedTech,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          status: 'completed' as const
        };

        setCurrentJob(mockJob);
        setCurrentProject(mockProject);

        loadMockOutput(userInput, selectedTech);
      }
    }
  }, [userInput, selectedTech, currentJob, setCurrentJob, setCurrentProject, fromHistory, projectId, jobId]);

  // Also load output when component mounts with URL params
  useEffect(() => {
    if (userInput && selectedTech && !output.code) {
      loadMockOutput(userInput, selectedTech);
    }
  }, [userInput, selectedTech, output.code]);

  const loadMockOutput = async (prompt: string, tech: string) => {
    try {
      const { generateMockOutput } = await import('../../lib/api');
      const result = generateMockOutput(prompt, tech);
      useAppStore.getState().updateOutput(result);

      const store = useAppStore.getState();
      const baseTime = Date.now();
      const mockLogs = [
        {
          id: `log_${baseTime}_1`,
          jobId: store.currentJob?.id || 'mock_job',
          timestamp: new Date(baseTime - 5000).toISOString(),
          level: 'info' as const,
          message: 'Starting React e-commerce application generation...'
        },
        {
          id: `log_${baseTime + 1}_2`,
          jobId: store.currentJob?.id || 'mock_job',
          timestamp: new Date(baseTime - 4000).toISOString(),
          level: 'info' as const,
          message: 'Analyzing requirements: Create a comprehensive e-commerce website...'
        },
        {
          id: `log_${baseTime + 2}_3`,
          jobId: store.currentJob?.id || 'mock_job',
          timestamp: new Date(baseTime - 3000).toISOString(),
          level: 'info' as const,
          message: 'Setting up project structure...'
        },
        {
          id: `log_${baseTime + 3}_4`,
          jobId: store.currentJob?.id || 'mock_job',
          timestamp: new Date(baseTime - 2000).toISOString(),
          level: 'success' as const,
          message: 'E-commerce application generated successfully!'
        },
        {
          id: `log_${baseTime + 4}_5`,
          jobId: store.currentJob?.id || 'mock_job',
          timestamp: new Date(baseTime).toISOString(),
          level: 'info' as const,
          message: 'Build completed in 4.7s'
        }
      ];

      // Add logs to store
      mockLogs.forEach(log => store.addLog(log));
    } catch (error) {
    }
  };

  const tabs = [
    { id: 'preview', label: 'Preview', icon: 'eye' },
    { id: 'workflow', label: 'Workflow', icon: 'play' },
    { id: 'console', label: 'Console', icon: 'monitor' },
    { id: 'code', label: 'Code', icon: 'code' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'preview':
        return <PreviewPanel />;
      case 'console':
        return <ConsolePanel />;
      case 'workflow':
        return <WorkflowPanel />;
      case 'code':
        return <CodeViewer />;
      default:
        return <PreviewPanel />;
    }
  };

  return (
    <div className="flex h-screen bg-transparent gap-6 ps-6">
      {/* Left Panel */}
      <div className="w-120 flex flex-col flex-shrink-0 mb-8">
        {/* Left Panel Header - Outside Card */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <h1 className="text-lg font-semibold text-gray-800">
                {currentProject?.name || userInput.slice(0, 30) + '...'}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Tokens Used</span>
              <div className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
                {Math.floor((currentJob?.tokensUsed || 0) / 1000)}K/32M
              </div>
            </div>
          </div>
        </div>

        {/* Left Panel Card */}
        <div className="bg-white/80 backdrop-blur-sm shadow-sm p-6 flex flex-col flex-1 mb-4" style={{ borderRadius: '0px' }}>
          {/* Card Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-sm text-gray-600">
                {currentJob?.status === 'completed' ? 'App generation completed' : 
                 currentJob?.status === 'processing' ? 'Building your app...' :
                 currentJob?.status === 'failed' ? 'Generation failed' :
                 'Starting app generation...'}
              </p>
            </div>
            <div className={`text-xs font-medium px-2 py-1 rounded-full ${
              (currentJob?.status === 'completed' || output.code) ? 'bg-green-100 text-green-700' :
              currentJob?.status === 'processing' ? 'bg-blue-100 text-blue-700' :
              currentJob?.status === 'failed' ? 'bg-red-100 text-red-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {(currentJob?.status === 'completed' || output.code) ? '✓ Generation Successful' : 
               currentJob?.status === 'processing' ? '⏳ Processing' :
               currentJob?.status === 'failed' ? '✗ Failed' :
               '⏳ Pending'}
            </div>
          </div>

          {/* Progress Bar */}
          {(currentJob || output.code) && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Progress</span>
                <span>{output.code ? '100' : currentJob?.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    output.code ? 'bg-green-600' : 'bg-blue-600'
                  }`}
                  style={{ width: `${output.code ? '100' : currentJob?.progress || 0}%` }}
                />
              </div>
            </div>
          )}

          {/* Left Panel Content Area */}
          <div className="flex-1 bg-gray-50/50 backdrop-blur-sm border-2 border-dashed border-gray-200 min-h-0 overflow-hidden" style={{ borderRadius: '0px' }}>
            {modifications.filter(mod => mod.jobId === currentJob?.id).length > 0 ? (
              <div className="h-full overflow-y-auto">
                <ModificationHistory modifications={modifications} currentJobId={currentJob?.id} />
              </div>
            ) : (currentJob?.status === 'completed' || output.code) ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 text-green-500">
                    <svg fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <p className="text-green-600 text-sm font-medium">Generation Successful!</p>
                  <p className="text-gray-500 text-xs mt-1">Your app is ready to view</p>
                  <div className="mt-3 text-xs text-gray-400">
                    <p>✓ Code generated</p>
                    <p>✓ Preview ready</p>
                    <p>✓ Console logs available</p>
                    <p>✓ Workflow completed</p>
                  </div>
                </div>
              </div>
            ) : currentJob?.status === 'processing' ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                  <p className="text-blue-600 text-sm font-medium">Generating...</p>
                  <p className="text-gray-500 text-xs mt-1">{currentJob.progress}% complete</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-400 text-sm">Generated content will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Input Area - Real-time Modification */}
        <ModificationInput />
      </div>

      {/* Right Panel */}
      <div className="flex-1 bg-white/80 ms-6 mb-4 backdrop-blur-sm shadow-sm flex flex-col min-w-0" style={{ borderRadius: '0px' }}>
        {/* Right Panel Header - Tabs */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon === 'eye' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>}
                  {tab.icon === 'play' && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>}
                  {tab.icon === 'monitor' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>}
                  {tab.icon === 'code' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>}
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <DeployButton variant="primary" size="md" />
              <button className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel Content Area */}
        <div className="flex-1 p-6 min-h-0">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}