import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Cart from './pages/Cart';

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  // check if user is logged in simple way
  useEffect(() => {
    const checkLogin = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {
          console.log("Error parsing user");
        }
      }
      
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        try {
          setCart(JSON.parse(storedCart));
        } catch (e) {}
      }
    };
    checkLogin();
  }, []);

  const handleLogin = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const addToCart = (product) => {
    const newCart = [...cart, product];
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    alert('Added to cart!');
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar user={user} handleLogout={handleLogout} cartCount={cart.length} />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} user={user} />} />
            <Route path="/login" element={!user ? <Login handleLogin={handleLogin} /> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <Register handleLogin={handleLogin} /> : <Navigate to="/" />} />
            <Route path="/dashboard" element={user && user.role === 'seller' ? <Dashboard /> : <Navigate to="/" />} />
            <Route path="/cart" element={<Cart cart={cart} user={user} clearCart={clearCart} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
