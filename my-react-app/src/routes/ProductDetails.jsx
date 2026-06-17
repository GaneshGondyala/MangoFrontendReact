import React from "react";
import {useProductDetails} from "../services/ProductServivce";
import { useParams } from 'react-router-dom';
import './First.css'
function ProductDetails() {
  const { productId } = useParams();
  const [product, setProduct] = React.useState(null);

  React.useEffect(() => {
    async function fetchProduct() {
      const productData = await useProductDetails(productId);
      setProduct(productData);
    }
    fetchProduct();
  }, [productId]);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="product-details-container">
  <div className="product-header">
    <h1>{product.name}</h1>
    <h2>₹ {product.price?.toFixed(2)}</h2>
  </div>

  <div className="product-body">
    <div className="product-image-section">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="product-image"
      />
    </div>

    <div className="product-info-section">
      <span className="category-badge">
        {product.categoryName}
      </span>

      <p className="product-description">
        {product.description}
      </p>

      <div className="quantity-section">
        <label>Quantity</label>
        <input
          type="number"
          min="1"
          defaultValue="1"
          className="quantity-input"
        />
      </div>
    </div>
  </div>

  <div className="product-actions">
    <button className="back-btn">
      Back to List
    </button>

    <button className="cart-btn">
      Add to Cart
    </button>
  </div>
</div>
  );
}

export default ProductDetails;