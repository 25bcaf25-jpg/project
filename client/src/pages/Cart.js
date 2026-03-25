import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cart, user, clearCart }) => {
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  // calculate total price
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!user) {
      setMessage('Please login first to place order');
      return;
    }

    if (cart.length === 0) {
      setMessage('Cart is empty');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        }
      };

      // format items for backend
      const items = cart.map(item => ({
        product: item._id,
        name: item.name,
        price: item.price,
        qty: 1
      }));

      const body = JSON.stringify({
        items,
        totalAmount: total,
        address
      });

      await axios.post('/api/orders', body, config);
      setMessage('Order placed successfully!');
      clearCart();
      
      setTimeout(() => {
        navigate('/');
      }, 3000);

    } catch (err) {
      console.error(err);
      setMessage('Failed to place order');
    }
  };

  return (
    <div>
      <h2 className="text-center my">Shopping Cart</h2>
      
      {message && <div className="text-center" style={{padding: '10px', background: '#d4edda', color: '#155724', marginBottom: '20px'}}>{message}</div>}

      <div style={{display: 'flex', gap: '30px', flexWrap: 'wrap'}}>
        <div style={{flex: 2, background: 'white', padding: '20px', borderRadius: '5px', border: '1px solid #ddd'}}>
          <h3>Cart Items ({cart.length})</h3>
          <hr style={{margin: '10px 0'}} />
          
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px', paddingBottom: '10px', borderBottom: '1px solid #eee'}}>
                <div>
                  <h4>{item.name}</h4>
                  <p style={{fontSize: '14px', color: 'grey'}}>Seller: {item.sellerName}</p>
                </div>
                <div style={{fontWeight: 'bold', color: '#0056b3'}}>
                  ${item.price}
                </div>
              </div>
            ))
          )}
          
          {cart.length > 0 && (
            <div style={{textAlign: 'right', marginTop: '20px'}}>
              <button onClick={clearCart} className="btn btn-danger">Clear Cart</button>
            </div>
          )}
        </div>

        <div style={{flex: 1, background: 'white', padding: '20px', borderRadius: '5px', border: '1px solid #ddd', minWidth: '300px'}}>
          <h3>Order Summary</h3>
          <hr style={{margin: '10px 0'}} />
          
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold', marginBottom: '20px'}}>
            <span>Total:</span>
            <span>${total}</span>
          </div>

          <form onSubmit={placeOrder}>
            <div className="form-group">
              <label>Delivery Address</label>
              <textarea 
                value={address} 
                onChange={(e) => setAddress(e.target.value)} 
                required 
                placeholder="Enter your full address"
                rows="3"
              ></textarea>
            </div>
            <button type="submit" className="btn btn-block" disabled={cart.length === 0}>
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Cart;
