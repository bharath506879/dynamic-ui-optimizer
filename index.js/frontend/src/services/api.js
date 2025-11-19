import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 5000,
});

/**
 * Get layout decision from backend optimizer
 */
export const getDecision = async (context = {}) => {
  try {
    const response = await api.get('/decide', { params: context });
    return response.data;
  } catch (error) {
    console.error('Error fetching decision:', error);
    throw error;
  }
};

/**
 * Send reward signal to backend optimizer
 */
export const sendReward = async (rewardData) => {
  try {
    const response = await api.post('/reward', rewardData);
    return response.data;
  } catch (error) {
    console.error('Error sending reward:', error);
    throw error;
  }
};

/**
 * Get current optimizer state
 */
export const getOptimizerState = async () => {
  try {
    const response = await api.get('/state');
    return response.data;
  } catch (error) {
    console.error('Error fetching optimizer state:', error);
    throw error;
  }
};

/**
 * Reset optimizer
 */
export const resetOptimizer = async () => {
  try {
    const response = await api.post('/state/reset');
    return response.data;
  } catch (error) {
    console.error('Error resetting optimizer:', error);
    throw error;
  }
};

export default api;