// store/useAppStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';


export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string;
  createdAt: string;
  updatedAt: string;
  status: 'building' | 'completed' | 'failed';
}

export interface Job {
  id: string;
  projectId: string;
  prompt: string;
  techStack: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  tokensUsed: number;
  createdAt: string;
  completedAt?: string;
  error?: string;
}

export interface LogEntry {
  id: string;
  jobId: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
}

export interface ModificationEntry {
  id: string;
  jobId: string;
  timestamp: string;
  originalPrompt: string;
  modification: string;
  thinkingProcess: string[];
  status: 'processing' | 'completed' | 'failed';
  output?: OutputContent;
}

export interface OutputContent {
  preview?: string;
  code?: string;
  console?: string;
  workflow?: any;
}

interface AppState {
  // Current job state
  currentJob: Job | null;
  currentProject: Project | null;
  
  // Projects and jobs
  projects: Project[];
  jobs: Job[];
  
  // Real-time data
  logs: LogEntry[];
  output: OutputContent;
  tokenUsage: number;
  modifications: ModificationEntry[];
  
  // UI state
  isSidebarOpen: boolean;
  activeTab: 'preview' | 'workflow' | 'console' | 'code';
  
  // WebSocket connection
  isConnected: boolean;
  connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
  
  // Log counter for unique IDs
  logCounter: number;
  
  // Actions
  setCurrentJob: (job: Job | null) => void;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  addJob: (job: Job) => void;
  updateJob: (jobId: string, updates: Partial<Job>) => void;
  addLog: (log: LogEntry) => void;
  updateOutput: (output: Partial<OutputContent>) => void;
  addModification: (modification: ModificationEntry) => void;
  updateModification: (modificationId: string, updates: Partial<ModificationEntry>) => void;
  clearHistory: () => void;
  ensureProjectsCompleted: () => void;
  setTokenUsage: (tokens: number) => void;
  setSidebarOpen: (isOpen: boolean) => void;
  setActiveTab: (tab: 'preview' | 'workflow' | 'console' | 'code') => void;
  setConnectionStatus: (status: 'connecting' | 'connected' | 'disconnected' | 'error') => void;
  setConnected: (isConnected: boolean) => void;
  getNextLogId: () => string;
  
  // Complex actions
  createNewJob: (prompt: string, techStack: string) => Promise<string>;
  updateJobProgress: (jobId: string, progress: number) => void;
  completeJob: (jobId: string, output: OutputContent) => void;
  failJob: (jobId: string, error: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentJob: null,
      currentProject: null,
      projects: [],
      jobs: [],
      logs: [],
      output: {},
      tokenUsage: 0,
      modifications: [],
      isSidebarOpen: false,
      activeTab: 'preview',
      isConnected: false,
      connectionStatus: 'disconnected',
      logCounter: 0,
      
      // Basic setters with state comparison to prevent unnecessary updates
      setCurrentJob: (currentJob) => set((state) => {
        if (state.currentJob?.id === currentJob?.id) return state;
        return { currentJob };
      }),
      setCurrentProject: (currentProject) => set((state) => {
        if (state.currentProject?.id === currentProject?.id) return state;
        return { currentProject };
      }),
      setSidebarOpen: (isSidebarOpen) => set((state) => {
        if (state.isSidebarOpen === isSidebarOpen) return state;
        return { isSidebarOpen };
      }),
      setActiveTab: (activeTab) => set((state) => {
        if (state.activeTab === activeTab) return state;
        return { activeTab };
      }),
      setConnectionStatus: (connectionStatus) => set((state) => {
        if (state.connectionStatus === connectionStatus) return state;
        return { connectionStatus };
      }),
      setConnected: (isConnected) => set((state) => {
        if (state.isConnected === isConnected) return state;
        return { isConnected };
      }),
      
      getNextLogId: () => {
        const state = get();
        const newCounter = state.logCounter + 1;
        set({ logCounter: newCounter });
        return `log_${Date.now()}_${newCounter}`;
      },
      
      // Project management
      addProject: (project) => set((state) => ({
        projects: [...state.projects, project]
      })),
      
      // Job management
      addJob: (job) => set((state) => ({
        jobs: [...state.jobs, job]
      })),
      
      updateJob: (jobId, updates) => set((state) => ({
        jobs: state.jobs.map(job => 
          job.id === jobId ? { ...job, ...updates } : job
        ),
        currentJob: state.currentJob?.id === jobId 
          ? { ...state.currentJob, ...updates }
          : state.currentJob
      })),
      
      // Logging
      addLog: (log) => set((state) => ({
        logs: [...state.logs, log].slice(-100) // Keep last 100 logs
      })),
      
      // Output management
      updateOutput: (output) => set((state) => ({
        output: { ...state.output, ...output }
      })),
      
      setTokenUsage: (tokenUsage) => set({ tokenUsage }),
      
      // Complex actions
      createNewJob: async (prompt, techStack) => {
        const jobId = `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const projectId = `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        const newProject: Project = {
          id: projectId,
          name: prompt.slice(0, 50) + (prompt.length > 50 ? '...' : ''),
          description: prompt,
          techStack,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          status: 'building'
        };
        
        const newJob: Job = {
          id: jobId,
          projectId,
          prompt,
          techStack,
          status: 'pending',
          progress: 0,
          tokensUsed: 0,
          createdAt: new Date().toISOString()
        };
        
        set((state) => ({
          currentProject: newProject,
          currentJob: newJob,
          projects: [...state.projects, newProject],
          jobs: [...state.jobs, newJob],
          output: {},
          logs: []
        }));
        
        setTimeout(() => {
          get().updateJob(jobId, { status: 'processing' });
          get().addLog({
            id: get().getNextLogId(),
            jobId,
            timestamp: new Date().toISOString(),
            level: 'info',
            message: 'Job started processing...'
          });
        }, 1000);
        
        return jobId;
      },
      
      updateJobProgress: (jobId, progress) => {
        get().updateJob(jobId, { progress });
        get().addLog({
          id: get().getNextLogId(),
          jobId,
          timestamp: new Date().toISOString(),
          level: 'info',
          message: `Progress: ${progress}%`
        });
      },
      
      completeJob: (jobId, output) => {
        get().updateJob(jobId, { 
          status: 'completed', 
          completedAt: new Date().toISOString(),
          progress: 100
        });
        get().updateOutput(output);
        get().addLog({
          id: get().getNextLogId(),
          jobId,
          timestamp: new Date().toISOString(),
          level: 'success',
          message: 'Job completed successfully!'
        });
        
        // Update project status
        const state = get();
        if (state.currentProject) {
          const updatedProject = { ...state.currentProject, status: 'completed' as const };
          set({ 
            currentProject: updatedProject,
            projects: state.projects.map(p => 
              p.id === state.currentProject?.id 
                ? { ...p, status: 'completed' as const }
                : p
            )
          });
        }
      },
      
      failJob: (jobId, error) => {
        get().updateJob(jobId, { 
          status: 'failed', 
          completedAt: new Date().toISOString(),
          error
        });
        get().addLog({
          id: get().getNextLogId(),
          jobId,
          timestamp: new Date().toISOString(),
          level: 'error',
          message: `Job failed: ${error}`
        });
        
        // Update project status
        const state = get();
        if (state.currentProject) {
          const updatedProject = { ...state.currentProject, status: 'failed' as const };
          set({ 
            currentProject: updatedProject,
            projects: state.projects.map(p => 
              p.id === state.currentProject?.id 
                ? { ...p, status: 'failed' as const }
                : p
            )
          });
        }
      },

      // Modification actions
      addModification: (modification) => set((state) => ({
        modifications: [...state.modifications, modification]
      })),
      
      updateModification: (modificationId, updates) => set((state) => ({
        modifications: state.modifications.map(mod => 
          mod.id === modificationId ? { ...mod, ...updates } : mod
        )
      })),

      // Clear history action
      clearHistory: () => {
        // Clear localStorage flags
        localStorage.removeItem('hasTriedLoadingHistory');
        
        set((state) => ({
          projects: [],
          jobs: [],
          modifications: [],
          logs: [],
          output: {},
          currentJob: null,
          currentProject: null
        }));
      },

      // Ensure all projects are marked as completed (remove any stuck in building state)
      ensureProjectsCompleted: () => {
        set((state) => ({
          projects: state.projects.map(p => 
            p.status === 'building' ? { ...p, status: 'completed' as const } : p
          )
        }));
      }
    }),
    {
      name: 'app-store',
      partialize: (state) => ({
        projects: state.projects,
        jobs: state.jobs
      })
    }
  )
);
