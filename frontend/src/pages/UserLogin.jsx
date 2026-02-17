import React from "react";
import "../styles/auth.css";
import axiosInstance from "../axiosConfig";
import { useNavigate } from "react-router-dom";


export default function UserLogin(){
  const navigate = useNavigate();
  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      // Add your form submission logic here
      const email = e.target.email.value;
      const password = e.target.password.value;
      const response = await axiosInstance.post('/user/login', {
        email: email,
        password: password
      }, {
        withCredentials: true  //for generating cookie in browser and sending it with every request
      })

      console.log('Login successful:', response.data);
      navigate('/home');
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      console.error('Status code:', error.response?.status);
      console.error('Full error:', error);
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="brand">
          <h1>Welcome back</h1>
          <p>Sign in to your user account to continue.</p>
        </div>
        <form onSubmit={handlesubmit}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="you@example.com" />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password"  name="password" laceholder="Enter your password" />
        </div>

        <button className="btn">Sign in</button>

        <div className="foot">
          <a className="small-link" href="/user/register">Create account</a>
          <a className="small-link" href="#">Forgot password?</a>
        </div>
        </form>
      </div>
    </div>
  )
}
