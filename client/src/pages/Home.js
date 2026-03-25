import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = ({ addToCart, user }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // fetch products on load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // simple search function
  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      if (!search) {
        const res = await axios.get('/api/products');
        setProducts(res.data);
      } else {
        const res = await axios.get(`/api/products/search?q=${search}`);
        setProducts(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-center my">Welcome to Local Marketplace</h1>
      
      <div className="search-container text-center mb">
        <form onSubmit={handleSearch} style={{marginBottom: '20px'}}>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{padding: '10px', width: '300px', marginRight: '10px'}}
          />
          <button type="submit" className="btn">Search</button>
        </form>
      </div>

      <h2>Latest Products</h2>
      
      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard 
              key={product._id} 
              product={product} 
              addToCart={addToCart}
              isSeller={false}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
