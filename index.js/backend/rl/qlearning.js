/**
 * Q-Learning Engine for UI Optimization
 * 
 * States: User behavior features (category interests, time of day, recency)
 * Actions: Layout variants and section orderings
 * Reward: User engagement (clicks, dwell time)
 */

class QLearningOptimizer {
  constructor() {
    // Q-table: state -> action -> Q-value
    this.qTable = {};
    
    // Action space: different card variants and layout arrangements
    this.actions = [
      { id: 'layout_recommended_top', variant: 'A', section: 'recommended', position: 0 },
      { id: 'layout_trending_top', variant: 'B', section: 'trending', position: 0 },
      { id: 'layout_category_top', variant: 'C', section: 'category', position: 0 },
      { id: 'variant_A_focus', variant: 'A', section: 'all', position: 'keep' },
      { id: 'variant_B_focus', variant: 'B', section: 'all', position: 'keep' },
      { id: 'variant_C_focus', variant: 'C', section: 'all', position: 'keep' },
    ];
    
    // Learning parameters
    this.alpha = 0.1;        // Learning rate
    this.gamma = 0.95;       // Discount factor
    this.epsilon = 0.2;      // Exploration rate
    
    // Statistics tracking
    this.actionCounts = {};
    this.totalRewards = {};
    this.stateHistory = [];
    
    // Initialize action tracking
    this.actions.forEach(action => {
      this.actionCounts[action.id] = 0;
      this.totalRewards[action.id] = 0;
    });
    
    // User behavior tracking
    this.userBehavior = {
      categoryClicks: {
        electronics: 0,
        fashion: 0,
        grocery: 0,
        trending: 0,
        recommended: 0,
      },
      variantPerformance: {
        A: { clicks: 0, reward: 0 },
        B: { clicks: 0, reward: 0 },
        C: { clicks: 0, reward: 0 },
      },
      timeOfDay: 'morning',
      lastClickTime: Date.now(),
      interactionHistory: [],
    };
  }

  /**
   * Get current user state representation
   */
  getState(context = {}) {
    const hour = new Date().getHours();
    let timeOfDay = 'morning';
    if (hour >= 12 && hour < 17) timeOfDay = 'afternoon';
    else if (hour >= 17) timeOfDay = 'evening';
    
    // Find dominant category interest
    const categoryClicks = this.userBehavior.categoryClicks;
    const dominantCategory = Object.keys(categoryClicks).reduce((a, b) =>
      categoryClicks[a] > categoryClicks[b] ? a : b
    );
    
    // Find best performing variant
    const variantPerf = this.userBehavior.variantPerformance;
    const bestVariant = Object.keys(variantPerf).reduce((a, b) =>
      variantPerf[a].reward > variantPerf[b].reward ? a : b
    );
    
    // Create state string (used as key in Q-table)
    const state = `${timeOfDay}_${dominantCategory}_${bestVariant}`;
    
    this.userBehavior.timeOfDay = timeOfDay;
    
    return {
      state,
      timeOfDay,
      dominantCategory,
      bestVariant,
      totalInteractions: Object.values(categoryClicks).reduce((a, b) => a + b, 0),
    };
  }

  /**
   * Initialize or get Q-value for state-action pair
   */
  getQValue(state, actionId) {
    if (!this.qTable[state]) {
      this.qTable[state] = {};
    }
    if (this.qTable[state][actionId] === undefined) {
      this.qTable[state][actionId] = 0;
    }
    return this.qTable[state][actionId];
  }

  /**
   * Choose best action using epsilon-greedy strategy
   */
  chooseAction(state) {
    // Exploration vs Exploitation
    if (Math.random() < this.epsilon) {
      // Explore: random action
      return this.actions[Math.floor(Math.random() * this.actions.length)];
    } else {
      // Exploit: best action
      let bestAction = this.actions[0];
      let bestQValue = this.getQValue(state, bestAction.id);
      
      for (let action of this.actions) {
        const qValue = this.getQValue(state, action.id);
        if (qValue > bestQValue) {
          bestQValue = qValue;
          bestAction = action;
        }
      }
      return bestAction;
    }
  }

  /**
   * Decide on layout and variant for user
   */
  decide(context = {}) {
    const stateInfo = this.getState(context);
    const action = this.chooseAction(stateInfo.state);
    
    // Create layout order based on action
    const layoutOrder = this.createLayoutOrder(action);
    
    // Store decision for later reward update
    const decision = {
      timestamp: Date.now(),
      state: stateInfo.state,
      action: action.id,
      variant: action.variant,
      layoutOrder,
      stateInfo,
    };
    
    this.stateHistory.push(decision);
    
    return {
      decision: action.id,
      variant: action.variant,
      layoutOrder,
      stateInfo,
      qValues: this.getStateQValues(stateInfo.state),
    };
  }

  /**
   * Create layout section order based on action
   */
  createLayoutOrder(action) {
    const defaultOrder = ['recommended', 'trending', 'electronics', 'fashion', 'grocery', 'recently_viewed'];
    
    if (action.section === 'all') {
      return defaultOrder;
    }
    
    // Move specified section to the top
    const order = defaultOrder.filter(s => s !== action.section);
    order.unshift(action.section);
    return order;
  }

  /**
   * Get all Q-values for a state
   */
  getStateQValues(state) {
    const qValues = {};
    this.actions.forEach(action => {
      qValues[action.id] = this.getQValue(state, action.id);
    });
    return qValues;
  }

  /**
   * Update Q-value with reward
   */
  updateQValue(state, actionId, reward, nextState) {
    const currentQ = this.getQValue(state, actionId);
    
    // Find max Q-value for next state
    let maxNextQ = 0;
    this.actions.forEach(action => {
      maxNextQ = Math.max(maxNextQ, this.getQValue(nextState, action.id));
    });
    
    // Q-learning update rule: Q(s,a) = Q(s,a) + α[r + γ*max(Q(s',a')) - Q(s,a)]
    const newQ = currentQ + this.alpha * (reward + this.gamma * maxNextQ - currentQ);
    
    if (!this.qTable[state]) {
      this.qTable[state] = {};
    }
    this.qTable[state][actionId] = newQ;
  }

  /**
   * Process reward from user interaction
   */
  processReward(rewardData) {
    const { actionId, reward, category, variant, interactionType } = rewardData;
    
    // Update action statistics
    this.actionCounts[actionId] = (this.actionCounts[actionId] || 0) + 1;
    this.totalRewards[actionId] = (this.totalRewards[actionId] || 0) + reward;
    
    // Update category interest
    if (category && this.userBehavior.categoryClicks[category] !== undefined) {
      this.userBehavior.categoryClicks[category]++;
    }
    
    // Update variant performance
    if (variant && this.userBehavior.variantPerformance[variant]) {
      this.userBehavior.variantPerformance[variant].clicks++;
      this.userBehavior.variantPerformance[variant].reward += reward;
    }
    
    // Add to interaction history
    this.userBehavior.interactionHistory.push({
      timestamp: Date.now(),
      actionId,
      reward,
      category,
      variant,
      interactionType,
    });
    
    // Keep only last 100 interactions
    if (this.userBehavior.interactionHistory.length > 100) {
      this.userBehavior.interactionHistory.shift();
    }
    
    // Update Q-table if we have previous state
    if (this.stateHistory.length > 0) {
      const previousDecision = this.stateHistory[this.stateHistory.length - 1];
      const currentState = this.getState().state;
      
      this.updateQValue(
        previousDecision.state,
        previousDecision.action,
        reward,
        currentState
      );
    }
    
    return {
      processed: true,
      actionCounts: this.actionCounts[actionId],
      totalReward: this.totalRewards[actionId],
      timestamp: Date.now(),
    };
  }

  /**
   * Get complete optimizer state (for debugging/monitoring)
   */
  getState() {
    return {
      currentState: this.getState(),
      qTable: this.qTable,
      actionCounts: this.actionCounts,
      totalRewards: this.totalRewards,
      userBehavior: this.userBehavior,
      parameters: {
        alpha: this.alpha,
        gamma: this.gamma,
        epsilon: this.epsilon,
      },
      stateHistoryLength: this.stateHistory.length,
      recentHistory: this.stateHistory.slice(-10),
    };
  }

  /**
   * Reset optimizer (for testing)
   */
  reset() {
    this.qTable = {};
    this.actionCounts = {};
    this.totalRewards = {};
    this.stateHistory = [];
    
    this.actions.forEach(action => {
      this.actionCounts[action.id] = 0;
      this.totalRewards[action.id] = 0;
    });
    
    this.userBehavior = {
      categoryClicks: {
        electronics: 0,
        fashion: 0,
        grocery: 0,
        trending: 0,
        recommended: 0,
      },
      variantPerformance: {
        A: { clicks: 0, reward: 0 },
        B: { clicks: 0, reward: 0 },
        C: { clicks: 0, reward: 0 },
      },
      timeOfDay: 'morning',
      lastClickTime: Date.now(),
      interactionHistory: [],
    };
  }
}

module.exports = QLearningOptimizer;