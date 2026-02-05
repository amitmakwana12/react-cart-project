import React from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = ({ products, setProducts }) => {
  const handleIncrement = (id) => {
    setProducts(products.map(product =>
      product.id === id ? { ...product, quantity: product.quantity + 1 } : product
    ));
  };

  const handleDecrement = (id) => {
    setProducts(products.map(product =>
      product.id === id ? { ...product, quantity: Math.max(1, product.quantity - 1) } : product
    ));
  };

  const handleRemove = (id) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const calculateTotal = () => {
    return products.reduce((total, product) => total + product.price * product.quantity, 0).toFixed(2);
  };

  return (
    <div className="cart-container container">
      <h2>Shopping Cart</h2>
      {products.length === 0 ? (
        <p className="empty-cart-message">Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td>
                    <div className="product-item-details">
                      <img src={product.image} alt={product.name} />
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>
                    <div className="quantity-control">
                      <button onClick={() => handleDecrement(product.id)}>-</button>
                      <span>{product.quantity}</span>
                      <button onClick={() => handleIncrement(product.id)}>+</button>
                    </div>
                  </td>
                  <td>${(product.price * product.quantity).toFixed(2)}</td>
                  <td>
                    <button className="remove-btn" onClick={() => handleRemove(product.id)}><i className="fa fa-trash-o"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-summary-bottom">
            <div className="cart-total-display">
              <h3>Cart Total:</h3>
              <p className="total-amount">${calculateTotal()}</p>
            </div>
            <div className="checkout-actions">
              <Link to="/products" className="continue-shopping-btn">Continue Shopping</Link>
              <Link to="/checkout" className="proceed-checkout-btn">Proceed to Checkout</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
