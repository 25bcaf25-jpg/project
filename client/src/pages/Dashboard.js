import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: ''
  });
  const [message, setMessage] = useState('');

  const { name, description, price, category } = formData;

  const getMyProducts = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/products/seller/myproducts', {
        headers: { 'x-auth-token': token }
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getMyProducts();
  }, []);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        }
      };

      await axios.post('/api/products', formData, config);
      setMessage('Product added successfully!');
      setFormData({ name: '', description: '', price: '', category: '' });
      getMyProducts(); // refresh products
      
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage('Error adding product');
    }
  };

  const deleteProduct = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/products/${id}`, {
        headers: { 'x-auth-token': token }
      });
      getMyProducts(); // refresh products
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-center my">Seller Dashboard</h2>
      
      <div className="form-container">
        <h3>Add New Product</h3>
        {message && <p style={{color: 'green'}}>{message}</p>}
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input type="text" name="name" value={name} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" name="price" value={price} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select name="category" value={category} onChange={onChange} required>
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Food">Food</option>
              <option value="Books">Books</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={description} onChange={onChange} required></textarea>
          </div>
          <button type="submit" className="btn btn-block">Add Product</button>
        </form>
      </div>

      <h3 className="my">My Products</h3>
      <div className="products-grid">
        {products.map(product => (
           <ProductCard 
             key={product._id} 
             product={product} 
             isSeller={true}
             onDelete={deleteProduct}
           />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
