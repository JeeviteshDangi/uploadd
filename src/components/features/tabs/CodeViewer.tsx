// components/features/tabs/CodeViewer.tsx
"use client";
import { useState } from "react";
import { useAppStore } from "../../../store/useAppStore";

export default function CodeViewer() {
  const { output, currentJob } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedCode, setEditedCode] = useState(output.code || '');

  const handleSave = () => {
    // Update the output with edited code
    useAppStore.getState().updateOutput({ code: editedCode });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedCode(output.code || '');
    setIsEditing(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output.code || '');
  };

  const downloadCode = () => {
    const blob = new Blob([output.code || ''], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentJob?.techStack || 'app'}_code.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm font-mono">Code</span>
          <span className="text-xs text-gray-500">
            {currentJob?.techStack || 'Unknown'} • {output.code ? output.code.length : 0} characters
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {!isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer px-2 py-1 rounded hover:bg-gray-700 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={copyToClipboard}
                className="text-xs text-gray-400 hover:text-gray-300 cursor-pointer px-2 py-1 rounded hover:bg-gray-700 transition-colors"
              >
                Copy
              </button>
              <button
                onClick={downloadCode}
                className="text-xs text-gray-400 hover:text-gray-300 cursor-pointer px-2 py-1 rounded hover:bg-gray-700 transition-colors"
              >
                Download
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleSave}
                className="text-xs text-green-400 hover:text-green-300 cursor-pointer px-2 py-1 rounded hover:bg-gray-700 transition-colors"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="text-xs text-red-400 hover:text-red-300 cursor-pointer px-2 py-1 rounded hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      {/* Code Content */}
      <div className="h-full overflow-y-auto">
        {output.code ? (
          <div className="p-4">
            {isEditing ? (
              <textarea
                value={editedCode}
                onChange={(e) => setEditedCode(e.target.value)}
                className="w-full h-full min-h-[400px] bg-gray-900 text-gray-100 font-mono text-sm resize-none outline-none border border-gray-600 rounded p-4"
                placeholder="Enter your code here..."
              />
            ) : (
              <pre className="text-gray-100 font-mono text-sm whitespace-pre-wrap break-words">
                <code>{output.code}</code>
              </pre>
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 text-gray-600">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <p className="text-gray-400 mb-2">No code generated yet</p>
              <p className="text-sm text-gray-500">
                Generate your application to see the code here
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {output.code && (
        <div className="bg-gray-800 px-4 py-2 border-t border-gray-700 text-xs text-gray-500">
          <div className="flex items-center justify-between">
            <span>Lines: {output.code.split('\n').length}</span>
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      )}
    </div>
  );
}
