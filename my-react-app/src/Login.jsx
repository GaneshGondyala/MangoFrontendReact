import React, { useState } from 'react';
import { login } from './services/LoginRegisterService';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import './Login.css';

export default function Login() {
  const { register, handleSubmit, reset } = useForm();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const onSubmit = async (data) => {
    console.log("Form Data:", data);
    setError("");
    setIsLoading(true);
    
    try {
      const result = await login(data);
      console.log("Login successful:", result);
      authLogin(result);  // Save to context & localStorage
      navigate('/products');
      reset();
    } catch (err) {
      console.error("Login failed:", err);
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Username:</label>
          <input 
            type="text" 
            {...register('username', { required: 'Username is required' })} 
            disabled={isLoading}
          />
        </div>
        <div>
          <label>Password:</label>
          <input 
            type="password" 
            {...register('password', { required: 'Password is required' })} 
            disabled={isLoading}
          />
        </div>
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}