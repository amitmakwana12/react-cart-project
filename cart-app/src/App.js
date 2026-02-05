import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Products from './components/Products';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import User from './components/User';
import Categories from './components/Categories';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Stylish T-Shirt',
      category: 'Apparel',
      price: 25.00,
      image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=T-Shirt',
      quantity: 1
    },
    {
      id: 2,
      name: 'Casual Jeans',
      category: 'Apparel',
      price: 50.00,
      image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Jeans',
      quantity: 1
    },
    {
      id: 3,
      name: 'Leather Jacket',
      category: 'Apparel',
      price: 120.00,
      image: 'https://via.placeholder.com/150/008000/FFFFFF?text=Jacket',
      quantity: 1
    },
    {
      id: 4,
      name: 'Running Shoes',
      category: 'Footwear',
      price: 80.00,
      image: 'https://via.placeholder.com/150/FFFF00/000000?text=Shoes',
      quantity: 1
    },
    {
      id: 5,
      name: 'Sport Watch',
      category: 'Accessories',
      price: 150.00,
      image: 'https://via.placeholder.com/150/FF00FF/FFFFFF?text=Watch',
      quantity: 1
    }
  ]);
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleSignup = (newUser) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const addToCart = (productToAdd) => {
    setCartItems(prevCartItems => {
      const existingItem = prevCartItems.find(item => item.id === productToAdd.id);
      if (existingItem) {
        return prevCartItems.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCartItems, { ...productToAdd, quantity: 1 }];
      }
    });
  };

  const cartCount = cartItems.length;

  return (
    <Router>
      <div className="App">
        <Navbar user={user} handleLogout={handleLogout} cartCount={cartCount} />
        <Routes>
          <Route path="login" element={<Login handleLogin={handleLogin} />} />
          <Route path="signup" element={<Signup handleSignup={handleSignup} />} />
          <Route 
            path="/" 
            element={
              <ProtectedRoute user={user}>
                <Home products={products} addToCart={addToCart} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/products" 
            element={
              <ProtectedRoute user={user}>
                <Products products={products} addToCart={addToCart} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/user" 
            element={
              <ProtectedRoute user={user}>
                <User user={user} handleLogout={handleLogout} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/categories" 
            element={
              <ProtectedRoute user={user}>
                <Categories />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute user={user}>
                <Cart products={cartItems} setProducts={setCartItems} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <ProtectedRoute user={user}>
                <Checkout products={cartItems} />
              </ProtectedRoute>
            } 
          />
        </Routes>

      </div>
    </Router>
  );
}

export default App;


