import axios from "axios";
import { AUTH_API_BASE_URL } from '../config/api'

// Create axios instance with token
function getAxiosInstance() {
  const token = localStorage.getItem('authToken');
  const instance = axios.create({
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    }
  });

  if (token) {
    instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  return instance;
}

export async function login(credentials) {
  try {
    const response = await axios.post(`${AUTH_API_BASE_URL}/api/Auth/Login`, credentials);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
}

export async function getProtectedData() {
  try {
    const instance = getAxiosInstance();
    const response = await instance.get(`${AUTH_API_BASE_URL}/api/protected-endpoint`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Request failed');
  }
}