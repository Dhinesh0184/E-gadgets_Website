import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import ProductList from './components/ProductList';
import AdminAddProduct from './components/AdminAddProduct';
import Login from './Authentication/Login';
import Register from './Authentication/Register';
import Cart from './Cartcomponent/Cart'; // Create a Cart component
import './App.css';
const isAdmin=true;
const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Product List</Link></li>
            {isAuthenticated ? (
              <>
                <li><Link to="/admin">Admin Page</Link></li>
                <li><Link to="/cart">Cart</Link></li>
                <li><button onClick={() => { localStorage.removeItem('token'); setIsAuthenticated(false); }}>Logout</button></li>
              </>
            ) : (
              <>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
              </>
            )}
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {isAuthenticated ? (
            <>
              <Route path="/admin" element={<AdminAddProduct />} />
              <Route path="/cart" element={<Cart />} />
            </>
          ) : (
            <Route path="*" element={<Navigate to="/login" />} />
          )}
        </Routes>
      </div>
    </Router>
  );
};

export default App;
