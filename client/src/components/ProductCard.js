import React from 'react';

const ProductCard = ({ product, addToCart, isSeller, onDelete }) => {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p style={{color: 'grey', fontSize: '14px', marginBottom: '10px'}}>{product.category}</p>
      
      {/* placeholder for image if any */}
      <div style={{width: '100%', height: '150px', backgroundColor: '#e9ecef', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6c757d'}}>
        No Image
      </div>
      
      <p>{product.description}</p>
      <div className="price">${product.price}</div>
      <p style={{fontSize: '12px', marginTop: '5px'}}>Seller: {product.sellerName}</p>
      
      <div className="mt">
        {isSeller ? (
          <button onClick={() => onDelete(product._id)} className="btn btn-danger btn-block">Delete Product</button>
        ) : (
          <button onClick={() => addToCart(product)} className="btn btn-block">Add to Cart</button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
