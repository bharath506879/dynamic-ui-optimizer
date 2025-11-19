import React, { memo } from 'react';
import ProductCard from './ProductCard';
import '../styles/Section.css';

/**
 * Layout Section Component
 * Displays products in a horizontal scrollable grid
 */
const Section = memo(({ title, products, variant = 'A', sectionId, onProductClick }) => {
  return (
    <section className="layout-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <a href="#" className="see-all-link">See All →</a>
      </div>
      <div className="products-grid">
        {products && products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            variant={variant}
            onCardClick={() => onProductClick(product, sectionId, variant)}
          />
        ))}
      </div>
    </section>
  );
});

Section.displayName = 'Section';

export default Section;