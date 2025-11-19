import React, { memo } from 'react';
import '../styles/ProductCard.css';

/**
 * Product Card Component with 3 variants (A, B, C)
 * 
 * Variant A: Big image + price (standard)
 * Variant B: Small image + discount highlight
 * Variant C: Compact image + rating emphasis
 */
const ProductCard = memo(({ product, variant = 'A', onCardClick }) => {
  const handleClick = () => {
    onCardClick(product);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className={`product-card variant-${variant}`} onClick={handleClick}>
      {/* Variant A: Standard Large Card */}
      {variant === 'A' && (
        <div className="card-content-a">
          <div className="image-container">
            <img src={product.image} alt={product.title} className="product-image" />
            {discountPercent > 0 && (
              <div className="discount-badge">{discountPercent}% OFF</div>
            )}
          </div>
          <div className="card-info">
            <h3 className="product-title">{product.title}</h3>
            <div className="price-section">
              <span className="price">${product.price}</span>
              {product.originalPrice && (
                <span className="original-price">${product.originalPrice}</span>
              )}
            </div>
            <div className="rating-section">
              <span className="stars">⭐ {product.rating}</span>
              <span className="reviews">({product.reviews})</span>
            </div>
            <button className="add-to-cart-btn">Add to Cart</button>
          </div>
        </div>
      )}

      {/* Variant B: Compact with Discount Emphasis */}
      {variant === 'B' && (
        <div className="card-content-b">
          <div className="image-container-small">
            <img src={product.image} alt={product.title} className="product-image-small" />
          </div>
          <div className="card-info-b">
            <h4 className="product-title-b">{product.title}</h4>
            {discountPercent > 0 && (
              <div className="discount-highlight">🎉 {discountPercent}% Discount</div>
            )}
            <div className="price-section-b">
              <span className="price-b">${product.price}</span>
              <span className="savings">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
            </div>
            <button className="quick-add-btn">Quick Add</button>
          </div>
        </div>
      )}

      {/* Variant C: Compact with Rating Emphasis */}
      {variant === 'C' && (
        <div className="card-content-c">
          <div className="image-container-tiny">
            <img src={product.image} alt={product.title} className="product-image-tiny" />
          </div>
          <div className="card-info-c">
            <h4 className="product-title-c">{product.title}</h4>
            <div className="rating-emphasis">
              <div className="big-stars">⭐ {product.rating}</div>
              <div className="review-count">{product.reviews} reviews</div>
            </div>
            <div className="price-section-c">
              <span className="price-c">${product.price}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;