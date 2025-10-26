// components/features/DeployButton.tsx
"use client";
import { useState } from "react";
import { useAppStore } from "../../store/useAppStore";
import { useWebSocket } from "../../lib/websocket";
import { deployProject } from "../../lib/api";

interface DeployButtonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function DeployButton({ 
  variant = "primary", 
  size = "md",
  className = "" 
}: DeployButtonProps) {
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStatus, setDeployStatus] = useState<'idle' | 'deploying' | 'success' | 'error'>('idle');
  const [deployUrl, setDeployUrl] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const { currentProject, currentJob, user } = useAppStore();
  const { startDeploymentTracking } = useWebSocket();

  const handleDeploy = async () => {
    if (!currentProject || !user) {
      return;
    }

    if (!currentJob || currentJob.status !== 'completed') {
      return;
    }

    setIsDeploying(true);
    setDeployStatus('deploying');
    setErrorMessage('');

    try {
      // Start real-time deployment tracking
      startDeploymentTracking(currentProject.id);

      const result = await deployProject(currentProject.id);
      
      if (result.success && result.url) {
        setDeployStatus('success');
        setDeployUrl(result.url);
      } else {
        setDeployStatus('error');
        setErrorMessage(result.error || 'Deployment failed');
      }
    } catch (error) {
      setDeployStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Unknown deployment error');
    } finally {
      setIsDeploying(false);
    }
  };

  const getButtonStyles = () => {
    const baseStyles = "inline-flex items-center gap-2 font-medium transition-all cursor-pointer rounded-lg";
    
    const sizeStyles = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base"
    };

    const variantStyles = {
      primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500",
      secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-2 focus:ring-gray-500"
    };

    const stateStyles = {
      idle: "",
      deploying: "opacity-75 cursor-not-allowed",
      success: "bg-green-600 text-white hover:bg-green-700",
      error: "bg-red-600 text-white hover:bg-red-700"
    };

    return `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${stateStyles[deployStatus]} ${className}`;
  };

  const getButtonContent = () => {
    if (isDeploying || deployStatus === 'deploying') {
      return (
        <>
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          Deploying...
        </>
      );
    }

    if (deployStatus === 'success') {
      return (
        <>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
          </svg>
          Deployed Successfully
        </>
      );
    }

    if (deployStatus === 'error') {
      return (
        <>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
          </svg>
          Deployment Failed
        </>
      );
    }

    return (
      <>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
        </svg>
        Deploy
      </>
    );
  };

  const handleClick = () => {
    if (deployStatus === 'success' && deployUrl) {
      window.open(deployUrl, '_blank');
    } else if (deployStatus === 'error') {
      // Retry deployment
      setDeployStatus('idle');
      setErrorMessage('');
      handleDeploy();
    } else if (!isDeploying) {
      handleDeploy();
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        disabled={isDeploying || !currentProject || !currentJob || currentJob.status !== 'completed'}
        className={getButtonStyles()}
        aria-label={
          deployStatus === 'success' ? 'Open deployed application' :
          deployStatus === 'error' ? 'Retry deployment' :
          'Deploy application'
        }
      >
        {getButtonContent()}
      </button>

      {/* Status Messages */}
      {deployStatus === 'success' && deployUrl && (
        <div className="absolute top-full left-0 mt-2 p-3 bg-green-50 border border-green-200 rounded-lg shadow-lg z-10 min-w-[200px]">
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
            </svg>
            <div>
              <p className="text-sm font-medium text-green-800">Deployment Successful!</p>
              <p className="text-xs text-green-600 mt-1">Click to open your deployed application</p>
              <a 
                href={deployUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:text-blue-700 underline mt-1 block"
              >
                {deployUrl}
              </a>
            </div>
          </div>
        </div>
      )}

      {deployStatus === 'error' && errorMessage && (
        <div className="absolute top-full left-0 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg shadow-lg z-10 min-w-[200px]">
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
            <div>
              <p className="text-sm font-medium text-red-800">Deployment Failed</p>
              <p className="text-xs text-red-600 mt-1">{errorMessage}</p>
              <button 
                onClick={() => {
                  setDeployStatus('idle');
                  setErrorMessage('');
                  handleDeploy();
                }}
                className="text-xs text-blue-600 hover:text-blue-700 underline mt-1"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
