// components/features/TokenUsage.tsx
"use client";
import { useEffect, useState } from "react";
import { useAppStore } from "../../store/useAppStore";
import { getTokenUsage } from "../../lib/api";

interface TokenUsageProps {
  variant?: "badge" | "sidebar" | "compact";
  showUpgrade?: boolean;
}

export default function TokenUsage({ variant = "badge", showUpgrade = false }: TokenUsageProps) {
  const { tokenUsage } = useAppStore();
  const [usage, setUsage] = useState({ used: 0, limit: 32000000 });

  useEffect(() => {
    const fetchUsage = async () => {
      const data = await getTokenUsage();
      setUsage(data);
    };

    fetchUsage();
    // Update every 30 seconds
    const interval = setInterval(fetchUsage, 30000);
    return () => clearInterval(interval);
  }, [tokenUsage]);

  const percentage = Math.min((usage.used / usage.limit) * 100, 100);
  const isNearLimit = percentage > 80;
  const isAtLimit = percentage >= 100;

  const formatTokens = (tokens: number) => {
    if (tokens >= 1000000) {
      return `${(tokens / 1000000).toFixed(1)}M`;
    } else if (tokens >= 1000) {
      return `${(tokens / 1000).toFixed(1)}K`;
    }
    return tokens.toString();
  };

  if (variant === "compact") {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-600">Tokens:</span>
        <span className={`text-xs font-medium ${isNearLimit ? 'text-orange-600' : 'text-blue-600'}`}>
          {formatTokens(usage.used)}/{formatTokens(usage.limit)}
        </span>
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Token Usage</span>
          <span className={`text-sm font-medium ${isNearLimit ? 'text-orange-600' : 'text-blue-600'}`}>
            {formatTokens(usage.used)}/{formatTokens(usage.limit)}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div 
            className={`h-2 rounded-full transition-all ${
              isAtLimit ? 'bg-red-500' : isNearLimit ? 'bg-orange-500' : 'bg-blue-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        {isNearLimit && showUpgrade && (
          <button className="w-full text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors cursor-pointer">
            Upgrade for more tokens
          </button>
        )}
      </div>
    );
  }

  // Badge variant (default)
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        <div className={`w-2 h-2 rounded-full ${
          isAtLimit ? 'bg-red-500' : isNearLimit ? 'bg-orange-500' : 'bg-green-500'
        }`} />
        <span className="text-sm text-gray-600">Tokens</span>
      </div>
      
      <div className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
        {formatTokens(usage.used)}/{formatTokens(usage.limit)}
      </div>

      {isNearLimit && (
        <div className="text-xs text-orange-600 font-medium">
          {isAtLimit ? 'Limit reached' : 'Near limit'}
        </div>
      )}
    </div>
  );
}
