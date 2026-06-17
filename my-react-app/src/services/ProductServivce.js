import axios from "axios";
import { PRODUCT_API_BASE_URL } from '../config/api'
export async function getProducts() {

  const response = await axios.get(`${PRODUCT_API_BASE_URL}/api/Product`, {
    headers: {
      Accept: 'application/json',
    },
  });
  console.log('Product API response:', response);

  const products = Array.isArray(response.data)
    ? response.data
    : response.data?.result ?? response.data?.data ?? response.data?.products ?? [];

  console.log('Products:', products);
  return products;
}

export const useProducts = getProducts;
export async function getProduct(productId) {

  const token = localStorage.getItem('authToken');  // Get token from localStorage

  const response = await axios.get(`${PRODUCT_API_BASE_URL}/api/Product/${productId}`, {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,  // Add this line
    },
  });
  console.log('Product API response:', response);

  const product = Array.isArray(response.data)
    ? response.data
    : response.data?.result ?? response.data?.data ?? response.data?.products ?? [];

  console.log('Product:', product);
  return product;
}

export const useProductDetails = getProduct;