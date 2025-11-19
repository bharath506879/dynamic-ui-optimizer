import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import Section from '../components/Section';
import OptimizerPanel from '../components/OptimizerPanel';
import { mockProducts } from '../data/products';
import { useOptimizer } from '../hooks/useOptimizer';
import { resetOptimizer } from '../services/api';
import '../styles/Home.css';

/**
 * Main Home Page Component
 * Manages layout state and optimizer integration
 */
const Home = ({ apiBase }) => {
  const optimizer = useOptimizer();
  const [layoutOrder, setLayoutOrder] = useState([
    'recommended',
    'trending',
    'electronics',
    'fashion',
    'grocery',
    'recently_viewed',
  ]);
  const [variantMap, setVariantMap] = useState({
    recommended: 'A',
    trending: 'A',
    electronics: 'A',
    fashion: 'A',
    grocery: 'A',
    recently_viewed: 'A',
  });

  // Section metadata
  const sectionMetadata = {
    recommended: { title: '🎯 Recommended For You', icon: '⭐' },
    trending: { title: '🔥 Trending Now', icon: '📈' },
    electronics: { title: '💻 Electronics', icon: '⚡' },
    fashion: { title: '👕 Fashion', icon: '👗' },
    grocery: { title: '🛒 Grocery & Food', icon: '🥗' },
    recently_viewed: { title: '👀 Recently Viewed', icon: '🔄' },
  };

  // Initialize optimizer on mount
  useEffect(() => {
    optimizer.fetchDecision();
    optimizer.refreshState();
  }, []);

  // Update layout when decision changes
  useEffect(() => {
    if (optimizer.currentDecision) {
      setLayoutOrder(optimizer.currentDecision.layoutOrder);
      setVariantMap(prev => ({
        ...prev,
        [optimizer.currentDecision.decision.split('_').pop()]: optimizer.currentDecision.variant,
      }));
    }
  }, [optimizer.currentDecision]);

  // Handle product click
  const handleProductClick = useCallback((product, sectionId, variant) => {
    optimizer.addLog(`Clicked: ${product.title} from ${sectionId}`, 'click');

    // Send reward to backend
    const rewardData = {
      actionId: `layout_${sectionId}_top`,
      reward: 1,
      category: product.category,
      variant: variant,
      interactionType: 'product_click',
    };

    optimizer.trackReward(rewardData);
  }, [optimizer]);

  // Handle reset
  const handleReset = useCallback(async () => {
    await resetOptimizer();
    optimizer.clearLogs();
    setLayoutOrder(['recommended', 'trending', 'electronics', 'fashion', 'grocery', 'recently_viewed']);
    setVariantMap({
      recommended: 'A',
      trending: 'A',
      electronics: 'A',
      fashion: 'A',
      grocery: 'A',
      recently_viewed: 'A',
    });
    optimizer.fetchDecision();
    optimizer.addLog('Optimizer reset', 'info');
  }, [optimizer]);

  return (
    <div className="home-page">
      <Header onLogoClick={() => window.location.reload()} />

      <div className="main-container">
        <div className="content-area">
          {/* Hero Banner */}
          <div className="hero-banner">
            <div className="banner-content">
              <h1>🚀 Experience Adaptive Intelligence</h1>
              <p>Your interface learns from your behavior in real-time</p>
            </div>
          </div>

          {/* Sections */}
          <div className="sections-container">
            {layoutOrder.map(sectionId => (
              <Section
                key={sectionId}
                sectionId={sectionId}
                title={sectionMetadata[sectionId].title}
                products={mockProducts[sectionId] || []}
                variant={variantMap[sectionId] || 'A'}
                onProductClick={handleProductClick}
              />
            ))}
          </div>
        </div>

        {/* Optimizer Panel */}
        <aside className="sidebar">
          <OptimizerPanel
            optimizerState={optimizer.optimizerState}
            logs={optimizer.logs}
            currentDecision={optimizer.currentDecision}
            onReset={handleReset}
          />
        </aside>
      </div>
    </div>
  );
};

export default Home;