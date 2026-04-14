import React from 'react'
import "./Footer.css"

function Footer() {
    return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-brand">
          <h2>Tripza</h2>
          <p>Tripza delivers elegant journeys to the world's finest destinations, crafted for comfort and unforgettable experiences.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Destinations</h4>
          <ul>
            <li><a href="#">Bali Beach</a></li>
            <li><a href="#">Paris City</a></li>
            <li><a href="#">Dubai Marina</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Contact</h4>
          <ul>
            <li>hello@tripza.com</li>
            <li>+1 (800) 874-7922</li>
            <li>New York, USA</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <span  className='copy'>© 2025 Tripza. All rights reserved.</span>
        <span className='copy'>Privacy Policy · Terms of Service</span>
      </div>

    </footer>
  )
}
export default Footer;