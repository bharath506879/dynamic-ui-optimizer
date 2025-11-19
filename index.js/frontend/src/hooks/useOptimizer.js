import { useState, useCallback, useEffect } from 'react';
import { getDecision, sendReward, getOptimizerState } from '../services/api';

export const useOptimizer = () => {
  const [currentDecision, setCurrentDecision] = useState(null);
  const [optimizerState, setOptimizerState] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [logs, setLogs] = useState([]);

  // Fetch initial decision
  const fetchDecision = useCallback(async (context = {}) => {
    setLoading(true);
    try {
      const decision = await getDecision(context);
      setCurrentDecision(decision);
      addLog(`Decision made: ${decision.decision}`, 'decision');
      return decision;
    } catch (err) {
      setError(err.message);
      addLog(`Error: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  // Send reward and update state
  const trackReward = useCallback(async (rewardData) => {
    try {
      const result = await sendReward(rewardData);
      addLog(
        `Reward: ${rewardData.interactionType} on ${rewardData.category} (${rewardData.variant})`,
        'reward'
      );
      
      // Fetch new optimizer state
      const newState = await getOptimizerState();
      setOptimizerState(newState.state);
      
      return result;
    } catch (err) {
      setError(err.message);
      addLog(`Error sending reward: ${err.message}`, 'error');
    }
  }, []);

  // Fetch optimizer state for display
  const refreshState = useCallback(async () => {
    try {
      const state = await getOptimizerState();
      setOptimizerState(state.state);
      return state.state;
    } catch (err) {
      setError(err.message);
      addLog(`Error fetching state: ${err.message}`, 'error');
    }
  }, []);

  // Add log entry
  const addLog = useCallback((message, type = 'info') => {
    setLogs(prevLogs => [
      {
        id: Date.now(),
        message,
        type,
        timestamp: new Date(),
      },
      ...prevLogs,
    ].slice(0, 50)); // Keep last 50 logs
  }, []);

  // Clear logs
  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  return {
    currentDecision,
    optimizerState,
    loading,
    error,
    logs,
    fetchDecision,
    trackReward,
    refreshState,
    addLog,
    clearLogs,
  };
};

export default useOptimizer;