import React from "react";
import "../styles/auth.css";
import axiosInstance from "../axiosConfig";
import { useNavigate } from "react-router-dom";


export default function PartnerRegister(){
  const navigate = useNavigate();
  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      // Add your form submission logic here
      const contactPerson = e.target.contactPerson.value;
      const contactNumber = e.target.contactNumber.value;
      const address = e.target.address.value;
      const email = e.target.email.value;
      const password = e.target.password.value;

      console.log('Sending registration request to backend...');
      const response = await axiosInstance.post('/foodpartner/register', {
        contactname: contactPerson,
        contactnumber: contactNumber,
        address: address,
        email: email,
        password: password
      }, {
        withCredentials: true  //for generating cookie in browser and sending it with every request
      })

      console.log('Registration successful:', response.data);
      navigate('/createfood');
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
          <h1>Partner sign up</h1>
          <p>Create an account to manage your restaurant and orders.</p>
        </div>
         
         <form onSubmit={handlesubmit}>
        <div className="form-group">
          <label>Contact person</label>
          <input type="text" name="contactPerson" placeholder="Owner / manager name" />
        </div>

        <div className="form-group">
          <label>Contact number</label>
          <input type="text" name="contactNumber" placeholder="+91 99999 99999" />
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea placeholder="Street, City, State, Pincode" name="address" style={{resize:'vertical',minHeight:72,padding:'0.75rem 0.9rem',borderRadius:10,background:'var(--input-bg)',border:'1px solid transparent',color:'var(--text)'}} />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="partner@example.com" name="email" />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="Create a password" name="password" />
        </div>

        <button className="btn">Register as Partner</button>

        <div className="foot" style={{flexDirection:'column',alignItems:'flex-start',gap:'0.5rem'}}>
          <div style={{color:'var(--muted)'}}>Already partnered?</div>
          <div style={{display:'flex',gap:8}}>
            <a className="small-link" href="/foodpartner/login">Sign in as Partner</a>
            <a className="small-link" href="/user/login">Sign in as User</a>
          </div>
        </div>
        </form>
      </div>
    </div>
  )
}
