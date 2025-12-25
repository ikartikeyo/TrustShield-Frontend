import React from "react";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <img src={logo} alt="TrustShield Logo" className="logo" />
      </div>

     
    </header>
  );
}
