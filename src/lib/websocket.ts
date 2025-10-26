// lib/websocket.ts
import { useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAppStore } from '../store/useAppStore';
import { simulateJobProcessing } from './api';

class WebSocketService {
  private socket: Socket | null = null;
  private isConnected = false;
  private isConnecting = false;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 1000;

  connect() {
    if (this.socket?.connected || this.isConnecting) {
      return;
    }

    // In production, this would connect to your actual WebSocket server
    this.simulateConnection();
  }

  private simulateConnection() {
    this.isConnecting = true;
    const store = useAppStore.getState();
    store.setConnectionStatus('connecting');
    
    setTimeout(() => {
      store.setConnected(true);
      store.setConnectionStatus('connected');
      this.isConnected = true;
      this.isConnecting = false;
      this.reconnectAttempts = 0;
      
    }, 1000);
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    
    this.isConnecting = false;
    const store = useAppStore.getState();
    store.setConnected(false);
    store.setConnectionStatus('disconnected');
    this.isConnected = false;
  }

  startJobProcessing(jobId: string, prompt: string, techStack: string) {
    if (!this.isConnected) {
      return;
    }

    const store = useAppStore.getState();
    
    // Add initial log
    const baseTime = Date.now();
    store.addLog({
      id: `log_${baseTime}_start`,
      jobId,
      timestamp: new Date().toISOString(),
      level: 'info',
      message: 'Job processing started...'
    });

    simulateJobProcessing(
      jobId,
      (progress) => {
        // Update progress
        store.updateJobProgress(jobId, progress);
        
        // Add progress logs
        if (progress % 20 === 0) {
          store.addLog({
            id: `log_${baseTime + progress}_${progress}`,
            jobId,
            timestamp: new Date().toISOString(),
            level: 'info',
            message: `Processing... ${progress}%`
          });
        }
      },
      (output) => {
        // Job completed
        store.completeJob(jobId, output);
        
        // Update token usage
        const estimatedTokens = Math.floor(prompt.length / 4) + Math.floor(JSON.stringify(output).length / 4);
        store.setTokenUsage(store.tokenUsage + estimatedTokens);
      },
      (error) => {
        // Job failed
        store.failJob(jobId, error);
      }
    );
  }

  // Send real-time modification request
  sendModification(jobId: string, modification: string) {
    if (!this.isConnected) {
      return;
    }

    const store = useAppStore.getState();
    const modTime = Date.now();
    
    // Add modification log
    store.addLog({
      id: `log_${modTime}_mod`,
      jobId,
      timestamp: new Date().toISOString(),
      level: 'info',
      message: `Applying modification: ${modification}`
    });

    setTimeout(() => {
      store.addLog({
        id: `log_${modTime + 1}_mod_complete`,
        jobId,
        timestamp: new Date().toISOString(),
        level: 'success',
        message: 'Modification applied successfully'
      });

      // Update output with modified content
      const currentOutput = store.output;
      const modifiedOutput = {
        ...currentOutput,
        preview: currentOutput.preview + `<div style="margin-top: 20px; padding: 10px; background: #e8f5e8; border-radius: 4px;">
          <strong>Modification Applied:</strong> ${modification}
        </div>`
      };
      
      store.updateOutput(modifiedOutput);
    }, 1500);
  }

  // Listen for deployment updates
  startDeploymentTracking(projectId: string) {
    if (!this.isConnected) {
      return;
    }

    const store = useAppStore.getState();
    const deployTime = Date.now();
    
    store.addLog({
      id: `log_${deployTime}_deploy_start`,
      jobId: store.currentJob?.id || 'unknown',
      timestamp: new Date().toISOString(),
      level: 'info',
      message: 'Starting deployment...'
    });

    setTimeout(() => {
      store.addLog({
        id: `log_${deployTime + 1}_deploy_build`,
        jobId: store.currentJob?.id || 'unknown',
        timestamp: new Date().toISOString(),
        level: 'info',
        message: 'Building project...'
      });
    }, 1000);

    setTimeout(() => {
      store.addLog({
        id: `log_${deployTime + 2}_deploy_upload`,
        jobId: store.currentJob?.id || 'unknown',
        timestamp: new Date().toISOString(),
        level: 'info',
        message: 'Uploading files...'
      });
    }, 2000);

    setTimeout(() => {
      const success = Math.random() > 0.1; // 90% success rate
      
      if (success) {
        const url = `https://mock-deployment-${projectId}.vercel.app`;
        store.addLog({
          id: `log_${deployTime + 3}_deploy_success`,
          jobId: store.currentJob?.id || 'unknown',
          timestamp: new Date().toISOString(),
          level: 'success',
          message: `Deployment successful! URL: ${url}`
        });
      } else {
        store.addLog({
          id: `log_${deployTime + 3}_deploy_fail`,
          jobId: store.currentJob?.id || 'unknown',
          timestamp: new Date().toISOString(),
          level: 'error',
          message: 'Deployment failed due to build errors'
        });
      }
    }, 4000);
  }

  // Get connection status
  getConnectionStatus() {
    return {
      isConnected: this.isConnected,
      status: this.isConnected ? 'connected' : 'disconnected'
    };
  }
}

// Create singleton instance
export const websocketService = new WebSocketService();

// Hook for using WebSocket service in components
export const useWebSocket = () => {
  const connect = useCallback(() => websocketService.connect(), []);
  const disconnect = useCallback(() => websocketService.disconnect(), []);
  const startJobProcessing = useCallback((jobId: string, prompt: string, techStack: string) => 
    websocketService.startJobProcessing(jobId, prompt, techStack), []);
  const sendModification = useCallback((jobId: string, modification: string) => 
    websocketService.sendModification(jobId, modification), []);
  const startDeploymentTracking = useCallback((projectId: string) => 
    websocketService.startDeploymentTracking(projectId), []);
  const getConnectionStatus = useCallback(() => 
    websocketService.getConnectionStatus(), []);

  return {
    connect,
    disconnect,
    startJobProcessing,
    sendModification,
    startDeploymentTracking,
    getConnectionStatus
  };
};
