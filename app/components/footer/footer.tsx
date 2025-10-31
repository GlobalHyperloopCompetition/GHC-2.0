'use client';
import React from 'react';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-glass">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="GHC-logo.png" className="footer-logo" />
            <p className="footer-rights">© 2026 GHC. All rights reserved.</p>
          </div>

          <div className="footer-links">
            <div>
              <h3>Company</h3>
              <a href="#">Mission & Vision</a>
              <a href="#">Our Team</a>
              <a href="#">Activity</a>
            </div>
            <div>
              <h3>Support</h3>
              <a href="#">Blog (Coming soon)</a>
              <a href="#">Contact us</a>
              <a href="#">Email</a>
            </div>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <div className="footer-email">
              <input type="email" placeholder="Your email address" />
              <button><i className="fa-solid fa-paper-plane"></i></button>
            </div>
            <div className="footer-contact-icons">
              <a href="#"><i className="fa-solid fa-phone"></i></a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=ghc@smail.iitm.ac.in"
                target="_blank"
                rel="noopener noreferrer"
              ><i className="fa-solid fa-envelope"></i></a>
            </div>
          </div>
        </div>

        <div className="footer-social">
          <a href="https://www.instagram.com/ghc_india/"><i className="fab fa-instagram"></i></a>
          <a href="https://www.linkedin.com/company/global-hyperloop-competition-iitm"><i className="fab fa-linkedin"></i></a>
          <a href="https://x.com/GHCIITM"><i className="fab fa-twitter"></i></a>
          <a href="https://www.youtube.com/@GHCIITM"><i className="fab fa-youtube"></i></a>
        </div>
      </div>
    </footer>
  );
}
