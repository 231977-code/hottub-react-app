import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data';
import './Pages.css';

const Products = ({ addToCart }) => {
  return (
    <div className="products-page container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Our <span className="text-gradient">Collection</span></h1>
        <p className="page-desc">Browse our curated selection of premium hot tubs, designed for both indoor and outdoor luxury.</p>
      </div>

      <div className="products-grid grid md:grid-cols-2 lg:grid-cols-3">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={addToCart} 
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
