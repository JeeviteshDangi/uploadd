// components/features/tabs/WorkflowPanel.tsx
"use client";
import { useAppStore } from "../../../store/useAppStore";

export default function WorkflowPanel() {
  const { output, currentJob } = useAppStore();

  const workflow = output.workflow || {
    steps: [
      { id: 'analyze', name: 'Analyze Requirements', status: 'pending', duration: '0s' },
      { id: 'setup', name: 'Setup Project', status: 'pending', duration: '0s' },
      { id: 'generate', name: 'Generate Code', status: 'pending', duration: '0s' },
      { id: 'build', name: 'Build Application', status: 'pending', duration: '0s' }
    ]
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
            </svg>
          </div>
        );
      case 'processing':
        return (
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        );
      case 'failed':
        return (
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
        );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'processing':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'failed':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="h-full bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-6 h-full overflow-y-auto">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Generation Workflow</h3>
          <p className="text-sm text-gray-600">
            Track the progress of your application generation
          </p>
        </div>

        <div className="space-y-4">
          {workflow.steps.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Connection line */}
              {index < workflow.steps.length - 1 && (
                <div className="absolute left-3 top-8 w-0.5 h-8 bg-gray-200"></div>
              )}
              
              <div className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${getStatusColor(step.status)}`}>
                {getStatusIcon(step.status)}
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{step.name}</h4>
                    {step.duration && step.duration !== '0s' && (
                      <span className="text-xs text-gray-500">{step.duration}</span>
                    )}
                  </div>
                  
                  <div className="mt-1">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      step.status === 'completed' ? 'bg-green-100 text-green-800' :
                      step.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      step.status === 'failed' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {step.status === 'processing' ? 'In Progress' : step.status.charAt(0).toUpperCase() + step.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Generation Summary</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Total Steps:</span>
              <span className="ml-2 font-medium">{workflow.steps.length}</span>
            </div>
            <div>
              <span className="text-gray-600">Completed:</span>
              <span className="ml-2 font-medium text-green-600">
                {workflow.steps.filter(s => s.status === 'completed').length}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Status:</span>
              <span className={`ml-2 font-medium ${
                currentJob?.status === 'completed' ? 'text-green-600' :
                currentJob?.status === 'failed' ? 'text-red-600' :
                'text-blue-600'
              }`}>
                {currentJob?.status === 'completed' ? 'Completed' :
                 currentJob?.status === 'failed' ? 'Failed' :
                 currentJob?.status === 'processing' ? 'Processing' :
                 'Pending'}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Progress:</span>
              <span className="ml-2 font-medium">{currentJob?.progress || 0}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
