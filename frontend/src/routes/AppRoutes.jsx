import React from "react";
import { BrowserRouter as Router, Route, Routes, NavLink } from "react-router-dom";
import UserRegister from "../pages/UserRegister";
import UserLogin from "../pages/UserLogin";
import PartnerRegister from "../pages/PartnerRegister";
import PartnerLogin from "../pages/PartnerLogin";
import "../styles/auth.css";
import Home from "../pages/general/home";
import Createfood from "../pages/Food/createfood";
import  Profile from "../pages/Foodpartner/profile";
import { useParams } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Router>
        <nav className="nav" style={{ paddingTop: 12 }}>
          <div className="nav-wrap">
            <NavLink to="/" className="nav-logo">ZomaToProj</NavLink>
            <div className="nav-links">
              <NavLink to="/user/register" className={({isActive}) => isActive ? 'active' : ''}>User Register</NavLink>
              <NavLink to="/user/login" className={({isActive}) => isActive ? 'active' : ''}>User Login</NavLink>
              <NavLink to="/foodpartner/register" className={({isActive}) => isActive ? 'active' : ''}>Partner Register</NavLink>
              <NavLink to="/foodpartner/login" className={({isActive}) => isActive ? 'active' : ''}>Partner Login</NavLink>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/user/register" element={<UserRegister />} />
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/foodpartner/register" element={<PartnerRegister />} />
          <Route path="/foodpartner/login" element={<PartnerLogin />} />
          <Route path="/" element={<UserLogin />} />
          <Route path="/home" element={<Home />} />
          <Route path="/createfood" element={<Createfood />} />
          <Route path="/profile/:id" element={<Profile />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;