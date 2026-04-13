import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, total } = useCart();

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Your Cart</h1>
      {items.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Your cart is empty.</p>
          <Link to="/" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {items.map(item => (
              <div key={item.product.id} className="cart-item glass-panel">
                <img src={item.product.image} alt={item.product.title} className="cart-item-image" />
                <div className="cart-item-info">
                  <h3 className="cart-item-title">{item.product.title}</h3>
                  <p className="cart-item-price">${item.product.price.toFixed(2)}</p>
                </div>
                <div className="quantity-controls">
                  <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>-</button>
                  <span style={{ width: '2rem', textAlign: 'center', fontWeight: '500' }}>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                </div>
                <button className="btn-danger" onClick={() => removeFromCart(item.product.id)} style={{ marginLeft: '1rem' }}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary glass-panel">
            <h2>Order Summary</h2>
            <div style={{ marginTop: '2rem' }}>
              <div className="summary-row">
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link to="/checkout" className="btn-primary" style={{ display: 'block', textAlign: 'center', fontSize: '1.1rem' }}>Proceed to Checkout</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;