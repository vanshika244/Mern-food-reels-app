import React from "react";
import "../styles/auth.css";
import axiosInstance from "../axiosConfig";
import { useNavigate } from "react-router-dom";

export default function UserRegister(){
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      // Add your form submission logic here
      const fullname = e.target.fullname.value;
      const email = e.target.email.value;
      const password = e.target.password.value;

      console.log('Sending registration request to backend...');
      const response = await axiosInstance.post('/user/register', {
        fullname: fullname,
        email: email,
        password: password
      }, {
        withCredentials: true  //for generating cookie in browser and sending it with every request
      })

      console.log('Registration successful:', response.data);
      navigate('/home');
    } catch (error) {
      console.error('Registration error:', error.response?.data || error.message);
      console.error('Status code:', error.response?.status);
      console.error('Full error:', error);
    }
  }
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="brand">
          <h1>Create account</h1>
          <p>Sign up as a hungry user to order delicious meals.</p>
        </div>

        <form onSubmit={handlesubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="fullname" placeholder="Full name" required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="you@example.com" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Create a password" required />
          </div>

          <button type="submit" className="btn">Register as User</button>

          <div className="foot">
            <div style={{color:'var(--muted)'}}>Already have an account?</div>
            <a className="small-link" href="/user/login">Sign in</a>
          </div>
        </form>
      </div>
    </div>
  )
}
