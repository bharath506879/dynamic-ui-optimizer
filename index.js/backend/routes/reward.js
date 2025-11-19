const express = require('express');
const router = express.Router();
const QLearningOptimizer = require('../rl/qlearning');

// Initialize global optimizer instance
const optimizer = new QLearningOptimizer();

/**
 * POST /api/reward
 * Updates the optimizer with user reward/engagement signal
 * 
 * Expected body:
 * {
 *   actionId: string,
 *   reward: number,
 *   category: string,
 *   variant: string,
 *   interactionType: string (click, dwell, hover, etc)
 * }
 */
router.post('/', (req, res) => {
  try {
    const { actionId, reward = 1, category, variant, interactionType = 'click' } = req.body;
    
    if (!actionId) {
      return res.status(400).json({ 
        success: false, 
        error: 'actionId is required' 
      });
    }
    
    const rewardData = {
      actionId,
      reward: parseFloat(reward),
      category,
      variant,
      interactionType,
    };
    
    const result = optimizer.processReward(rewardData);
    
    res.json({
      success: true,
      result,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in /reward:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;