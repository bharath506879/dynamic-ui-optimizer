import React, { useEffect, useState } from 'react';
import '../styles/OptimizerPanel.css';

/**
 * Optimizer Panel Component
 * Displays real-time RL engine state and logs
 */
const OptimizerPanel = ({ optimizerState, logs, currentDecision, onReset }) => {
  const [expandedLogs, setExpandedLogs] = useState(false);

  // Format Q-values for display
  const renderQValues = () => {
    if (!currentDecision || !currentDecision.qValues) return null;

    const topActions = Object.entries(currentDecision.qValues)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    return topActions.map(([action, qValue]) => (
      <div key={action} className="q-value-item">
        <span className="action-name">{action}</span>
        <span className="q-value">{qValue.toFixed(3)}</span>
      </div>
    ));
  };

  // Render category interests
  const renderCategoryInterests = () => {
    if (!optimizerState || !optimizerState.userBehavior) return null;

    const categories = optimizerState.userBehavior.categoryClicks;
    return Object.entries(categories).map(([cat, count]) => (
      <div key={cat} className="category-item">
        <span className="category-name">{cat}</span>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${Math.min(count * 10, 100)}%` }}
          ></div>
        </div>
        <span className="count">{count}</span>
      </div>
    ));
  };

  // Render variant performance
  const renderVariantPerformance = () => {
    if (!optimizerState || !optimizerState.userBehavior) return null;

    const variants = optimizerState.userBehavior.variantPerformance;
    return Object.entries(variants).map(([variant, data]) => (
      <div key={variant} className="variant-item">
        <span className="variant-label">Variant {variant}</span>
        <span className="variant-stats">
          {data.clicks} clicks • {data.reward.toFixed(1)} reward
        </span>
      </div>
    ));
  };

  // Render logs
  const renderLogs = () => {
    return logs.map(log => (
      <div key={log.id} className={`log-entry log-${log.type}`}>
        <span className="log-time">
          {log.timestamp.toLocaleTimeString()}
        </span>
        <span className="log-message">{log.message}</span>
      </div>
    ));
  };

  return (
    <div className="optimizer-panel">
      <div className="panel-header">
        <h3>🤖 Optimizer Engine</h3>
        <button className="reset-btn" onClick={onReset} title="Reset optimizer">
          ↻
        </button>
      </div>

      {/* Current State */}
      <div className="panel-section">
        <h4>Current State</h4>
        {currentDecision && currentDecision.stateInfo && (
          <div className="state-info">
            <div className="state-item">
              <span className="label">Time of Day:</span>
              <span className="value">{currentDecision.stateInfo.timeOfDay}</span>
            </div>
            <div className="state-item">
              <span className="label">Interest:</span>
              <span className="value">{currentDecision.stateInfo.dominantCategory}</span>
            </div>
            <div className="state-item">
              <span className="label">Best Variant:</span>
              <span className="value badge">{currentDecision.stateInfo.bestVariant}</span>
            </div>
            <div className="state-item">
              <span className="label">Interactions:</span>
              <span className="value">{currentDecision.stateInfo.totalInteractions}</span>
            </div>
          </div>
        )}
      </div>

      {/* Current Decision */}
      <div className="panel-section">
        <h4>Current Decision</h4>
        {currentDecision && (
          <div className="decision-info">
            <div className="decision-item">
              <span className="label">Action:</span>
              <span className="value code">{currentDecision.decision}</span>
            </div>
            <div className="decision-item">
              <span className="label">Variant:</span>
              <span className="value badge-variant">{currentDecision.variant}</span>
            </div>
            <div className="layout-order">
              <span className="label">Layout Order:</span>
              <div className="order-list">
                {currentDecision.layoutOrder &&
                  currentDecision.layoutOrder.map((section, idx) => (
                    <span key={section} className="order-item">
                      {idx + 1}. {section}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Q-Values */}
      <div className="panel-section">
        <h4>Top Q-Values</h4>
        <div className="q-values-list">
          {renderQValues()}
        </div>
      </div>

      {/* Category Interests */}
      <div className="panel-section">
        <h4>Category Interests</h4>
        <div className="categories-list">
          {renderCategoryInterests()}
        </div>
      </div>

      {/* Variant Performance */}
      <div className="panel-section">
        <h4>Variant Performance</h4>
        <div className="variants-list">
          {renderVariantPerformance()}
        </div>
      </div>

      {/* Activity Logs */}
      <div className="panel-section">
        <div className="logs-header">
          <h4>Activity Logs</h4>
          <button
            className="expand-btn"
            onClick={() => setExpandedLogs(!expandedLogs)}
          >
            {expandedLogs ? '▼' : '▶'}
          </button>
        </div>
        {expandedLogs && (
          <div className="logs-container">
            {logs.length > 0 ? renderLogs() : <p className="no-logs">No activity yet</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default OptimizerPanel;