import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, handleLogout, cartCount }) => {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Local Marketplace</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        
        {user ? (
          <>
            {user.role === 'seller' && (
              <li><Link to="/dashboard">Dashboard</Link></li>
            )}
            {user.role === 'buyer' && (
              <li><Link to="/cart">Cart ({cartCount})</Link></li>
            )}
            <li><span style={{color: '#ccc', marginRight: '10px'}}>Hi, {user.name}</span></li>
            <li><button onClick={handleLogout} className="btn btn-danger" style={{padding: '5px 10px'}}>Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
