// components/features/ModificationHistory.tsx
"use client";
import { useAppStore } from "../../store/useAppStore";

interface ModificationHistoryProps {
  modifications?: any[];
  currentJobId?: string;
}

export default function ModificationHistory({ modifications, currentJobId }: ModificationHistoryProps) {
  const { modifications: storeModifications, currentJob } = useAppStore();
  
  const mods = modifications || storeModifications;
  const jobId = currentJobId || currentJob?.id;

  // Filter modifications for current job
  const currentModifications = mods.filter(mod => mod.jobId === jobId);

  if (currentModifications.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        <div className="w-8 h-8 mx-auto mb-2 text-gray-400">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
          </svg>
        </div>
        <p className="text-sm">No modifications yet</p>
        <p className="text-xs text-gray-400 mt-1">Add changes using the input below</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="px-4 py-2 border-b border-gray-200">
        <h3 className="text-sm font-medium text-gray-700">Modification History</h3>
      </div>
      
      <div className="space-y-3 px-4">
        {currentModifications.map((mod, index) => (
          <div key={mod.id} className="border border-gray-200 rounded-lg p-3 bg-white">
            {/* Modification Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  mod.status === 'completed' ? 'bg-green-500' :
                  mod.status === 'processing' ? 'bg-blue-500 animate-pulse' :
                  'bg-red-500'
                }`}></div>
                <span className="text-xs font-medium text-gray-600">
                  Modification #{currentModifications.length - index}
                </span>
              </div>
              <span className="text-xs text-gray-400">
                {new Date(mod.timestamp).toLocaleTimeString()}
              </span>
            </div>

            {/* Modification Text */}
            <div className="mb-3">
              <p className="text-sm text-gray-800 bg-gray-50 p-2 rounded border-l-2 border-blue-500">
                "{mod.modification}"
              </p>
            </div>

            {/* Thinking Process */}
            {mod.thinkingProcess && mod.thinkingProcess.length > 0 && (
              <div className="mb-3">
                <h4 className="text-xs font-medium text-gray-600 mb-2">Thinking Process:</h4>
                <div className="space-y-1">
                  {mod.thinkingProcess.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-start gap-2 text-xs">
                      <div className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        {mod.status === 'processing' && stepIndex === mod.thinkingProcess.length - 1 ? (
                          <div className="w-2 h-2 border border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            stepIndex < mod.thinkingProcess.length - 1 || mod.status === 'completed' 
                              ? 'bg-blue-600' 
                              : 'bg-gray-300'
                          }`}></div>
                        )}
                      </div>
                      <span className={`text-xs ${
                        stepIndex < mod.thinkingProcess.length - 1 || mod.status === 'completed'
                          ? 'text-gray-700'
                          : 'text-gray-500'
                      }`}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status */}
            <div className="flex items-center justify-between">
              <span className={`text-xs px-2 py-1 rounded-full ${
                mod.status === 'completed' ? 'bg-green-100 text-green-700' :
                mod.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                'bg-red-100 text-red-700'
              }`}>
                {mod.status === 'completed' ? '✓ Completed' :
                 mod.status === 'processing' ? '⏳ Processing' :
                 '✗ Failed'}
              </span>
              
              {mod.status === 'completed' && (
                <span className="text-xs text-green-600 font-medium">
                  Output Updated
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
