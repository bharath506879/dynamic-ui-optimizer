const express = require('express');
const router = express.Router();
const QLearningOptimizer = require('../rl/qlearning');

// Initialize global optimizer instance
const optimizer = new QLearningOptimizer();

/**
 * GET /api/decide
 * Returns the best layout decision and card variant based on user behavior
 */
router.get('/', (req, res) => {
  try {
    const context = req.query;
    const decision = optimizer.decide(context);
    
    res.json({
      success: true,
      decision: decision.decision,
      variant: decision.variant,
      layoutOrder: decision.layoutOrder,
      stateInfo: decision.stateInfo,
      qValues: decision.qValues,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in /decide:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;