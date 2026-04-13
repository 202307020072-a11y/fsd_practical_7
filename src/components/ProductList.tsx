import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import type { Product } from '../types/Product';
import { useCart } from '../context/CartContext';

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get<Product[]>('https://fakestoreapi.com/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="spinner"></div>;
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card glass-panel">
          <div className="product-image-container">
            <img src={product.image} alt={product.title} className="product-image" />
          </div>
          <div className="product-info">
            <span className="product-category">{product.category}</span>
            <h3 className="product-title">{product.title}</h3>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <Link to={`/product/${product.id}`} className="btn-primary" style={{ flex: 1, textAlign: 'center' }}>Details</Link>
              <button className="btn-primary" style={{ flex: 1, background: 'var(--glass-bg)', border: '1px solid var(--accent)' }} onClick={() => addToCart(product)}>Add</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;