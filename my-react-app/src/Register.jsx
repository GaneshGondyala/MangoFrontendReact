import React from "react";
import { useForm } from 'react-hook-form';
import './Register.css'
export default function Register({ goHome }) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();
    function onSubmit(data) {
        console.log('Form Data:', data);
        reset();
    }
    return (
  <div className="register-page">
    <div className="register-card">
      <h1 className="register-title">Create Account</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            className="form-control"
            {...register("username", {
              required: "Username is required",
            })}
          />
          {errors.username && (
            <small className="error">{errors.username.message}</small>
          )}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            {...register("password", {
              required: "Password is required",
            })}
          />
          {errors.password && (
            <small className="error">{errors.password.message}</small>
          )}
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            className="form-control"
            {...register("phone", {
              required: "Phone number is required",
            })}
          />
          {errors.phone && (
            <small className="error">{errors.phone.message}</small>
          )}
        </div>

        <div className="form-group">
          <label>Role</label>
          <select
            className="form-control"
            {...register("role", {
              required: "Role is required",
            })}
          >
            <option value="">Select a role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          {errors.role && (
            <small className="error">{errors.role.message}</small>
          )}
        </div>

        <div className="button-group">
          <button type="submit" className="btn-register">
            Register
          </button>

          <button
            type="button"
            className="btn-home"
            onClick={goHome}
          >
            Home
          </button>
        </div>
      </form>
    </div>
  </div>
);
    
}
