import React, { useEffect, useState } from "react";
import { getProducts } from "../services/ProductServivce";
import productdetails from './ProductDetails'
import { useNavigate } from "react-router-dom";
import "./First.css";
function First() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
const navigate = useNavigate();
  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      setError("");

      try {
        const data = await getProducts();
        setProducts(data);
        console.log('Fetched products:', data);
      } catch (err) {
        console.error('Failed to load products:', err);
        setError(err.message || 'Failed to load products');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (isLoading) {
    return <h4>Loading products...</h4>;
  }

 return (
 <div className="products-container">
  {products.map((item) => (
    <div className="product-card" key={item.productId}>
      <h2>{item.name}</h2>

      <img
        src={item.imageUrl}
        alt={item.name}
        className="product-image"
      />

      <div className="product-info">
        <div className="price-category">
          <span className="price">₹ {item.price.toFixed(2)}</span>
          <span className="category">{item.categoryName}</span>
        </div>

        <p className="description">{item.description}</p>

        <button className="details-btn" onClick={() => navigate(`/product/${item.productId}`)}>
          Details
        </button>
      </div>
    </div>
  ))}
</div>
);
}

export default First;