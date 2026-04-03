import React from 'react';
import { ShoppingCart } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card glass-panel animate-fade-in">
      <div className="img-wrapper">
        <img src={product.image} alt={product.name} className="product-img" />
        <span className="category-badge">{product.category}</span>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          <button 
            className="btn btn-primary add-to-cart-btn" 
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
          >
            <ShoppingCart size={18} />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
