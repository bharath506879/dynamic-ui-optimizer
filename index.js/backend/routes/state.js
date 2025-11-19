const express = require('express');
const router = express.Router();
const QLearningOptimizer = require('../rl/qlearning');

// Initialize global optimizer instance
const optimizer = new QLearningOptimizer();

/**
 * GET /api/state
 * Returns the complete internal state of the optimizer for monitoring/debugging
 */
router.get('/', (req, res) => {
  try {
    const state = optimizer.getState();
    
    res.json({
      success: true,
      state,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in /state:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/state/reset
 * Resets the optimizer (for testing/demo purposes)
 */
router.post('/reset', (req, res) => {
  try {
    optimizer.reset();
    
    res.json({
      success: true,
      message: 'Optimizer reset successfully',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in /state/reset:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;