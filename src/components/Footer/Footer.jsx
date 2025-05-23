import React from 'react';
import footerLogo from "../../assets/logo...jpg"
import { Link } from 'react-router';
import { FaFacebook } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";


const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-black p-10 border-t-2"
        style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
        >
  <div className='flex items-center gap-0'>
    <img className='w-10' src={footerLogo} alt="" />
    <h1 className="app text-xl">SkillSphere</h1>
  </div>
  <nav>
    <h6 className="footer-title">LEGAL</h6>
    <Link to="/*">Term & Conditions</Link>
    <Link to="/*">Contact Details</Link>
  </nav>
  <nav>
    <h6 className="footer-title">Social</h6>
    <div className="grid grid-flow-col gap-4">
      <a href="https://www.facebook.com/anmoon.islam.31"><FaFacebook size={25}/></a>
      <a href="https://www.instagram.com/?hl=en"><FaInstagramSquare size={25}/></a>
      <a href="https://www.youtube.com/"><FaYoutube size={25}/></a>
    </div>
  </nav>
</footer>
    );
};

export default Footer;