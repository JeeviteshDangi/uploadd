// components/features/HistoryPanel.tsx
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import { getHistory } from "../../lib/api";
import { Project } from "../../store/useAppStore";

interface HistoryPanelProps {
  variant?: "sidebar" | "modal" | "page";
  onProjectSelect?: (project: Project) => void;
}

export default function HistoryPanel({ variant = "sidebar", onProjectSelect }: HistoryPanelProps) {
  const { user, projects, setCurrentProject, ensureProjectsCompleted, jobs, modifications, output, setCurrentJob } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // Remove automatic loading to prevent unnecessary spinner
  // Users can manually refresh if needed
  
  // Ensure any existing projects with 'building' status are marked as completed
  useEffect(() => {
    if (projects.some(p => p.status === 'building')) {
      ensureProjectsCompleted();
    }
  }, [projects, ensureProjectsCompleted]);

  const fetchHistory = async () => {
    if (!user) return;
    
    setIsLoading(true);
    setError("");
    
    try {
      const historyProjects = await getHistory(user.id);
      // Update store with fetched projects and create corresponding jobs
      historyProjects.forEach(project => {
        if (!projects.find(p => p.id === project.id)) {
          useAppStore.getState().addProject(project);
          
          // Create a corresponding completed job for the project
          const jobId = `job_${project.id}_${Date.now()}`;
          const job = {
            id: jobId,
            projectId: project.id,
            prompt: project.description,
            techStack: project.techStack,
            status: 'completed' as const,
            progress: 100,
            tokensUsed: Math.floor(project.description.length / 4),
            createdAt: project.createdAt,
            completedAt: project.updatedAt
          };
          useAppStore.getState().addJob(job);
        }
      });
    } catch (err) {
      setError("Failed to load project history");
    } finally {
      setIsLoading(false);
    }
  };

  const handleProjectClick = async (project: Project) => {
    // Set the current project
    setCurrentProject(project);
    onProjectSelect?.(project);
    
    // Find the corresponding job for this project
    const projectJob = jobs.find(job => job.projectId === project.id);
    if (projectJob) {
      setCurrentJob(projectJob);
    }
    
    // Navigate to output page with project data
    const params = new URLSearchParams({
      input: project.description,
      tech: project.techStack,
      projectId: project.id,
      jobId: projectJob?.id || '',
      fromHistory: 'true' // Flag to indicate this is from history
    });
    
    router.push(`/output?${params.toString()}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 168) { // 7 days
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'building':
        return 'bg-blue-100 text-blue-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
          </svg>
        );
      case 'building':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
          </svg>
        );
      case 'failed':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
          </svg>
        );
      default:
    return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
          </svg>
        );
    }
  };

  if (variant === "modal") {
  return (
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl w-full max-h-96 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Project History</h3>
          <button
            onClick={fetchHistory}
            disabled={isLoading}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "Refresh"}
          </button>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="space-y-3 max-h-64 overflow-y-auto">
          {projects.length === 0 && !isLoading ? (
            <div className="text-center py-8 text-gray-500">
              <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
              <p>No projects yet</p>
              <p className="text-xs mt-1">Create your first project to see it here</p>
              </div>
            ) : (
              projects.map((project) => (
                <div
                  key={project.id}
                onClick={() => handleProjectClick(project)}
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {project.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                
                    <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-gray-900 truncate">{project.name}</h4>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {getStatusIcon(project.status)}
                      {project.status}
                        </span>
                      </div>
                  <p className="text-sm text-gray-600 truncate">{project.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{formatDate(project.createdAt)}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{project.techStack}</span>
                  </div>
                  </div>
                </div>
              ))
            )}
          </div>
              </div>
    );
  }

  if (variant === "page") {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Project History</h1>
          <button
            onClick={fetchHistory}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            )}
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleProjectClick(project)}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-medium">
                    {project.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{project.name}</h3>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {getStatusIcon(project.status)}
                    {project.status}
                  </span>
                      </div>
                    </div>
              
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{project.description}</p>
              
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{formatDate(project.createdAt)}</span>
                <span>{project.techStack}</span>
                  </div>
                </div>
          ))}
        </div>

        {projects.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-600 mb-4">Create your first project to see it here</p>
            <button
              onClick={() => router.push("/")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
              </svg>
              Create New Project
            </button>
          </div>
        )}
      </div>
    );
  }

  // Sidebar variant (default)
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-medium text-gray-700">Recent Projects</h2>
        <button
          onClick={fetchHistory}
          disabled={isLoading}
          className="text-blue-600 hover:text-blue-700 text-xs cursor-pointer disabled:opacity-50"
        >
          {isLoading ? "..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="mb-3 p-2 bg-red-100 border border-red-300 text-red-700 rounded text-xs">
          {error}
        </div>
      )}

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {projects.slice(0, 5).map((project) => (
          <div
            key={project.id}
            onClick={() => handleProjectClick(project)}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-xs font-medium">
                {project.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1 mb-1">
                <span className="text-sm font-medium text-gray-900 truncate">{project.name}</span>
                <span className={`inline-flex items-center ${getStatusColor(project.status)} px-1 py-0.5 rounded text-xs`}>
                  {getStatusIcon(project.status)}
                </span>
              </div>
              <div className="text-xs text-gray-500">
                {formatDate(project.createdAt)} • {project.techStack}
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && !isLoading && (
        <div className="text-center py-4 text-gray-500">
          <p className="text-sm">No projects yet</p>
          <p className="text-xs mt-1">Create your first project</p>
        </div>
      )}
    </div>
  );
}
