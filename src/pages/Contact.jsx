import React from "react";
import ContactImg from "../assets/contact1.png"; 
import "../style/contact.css"
import Navbar from "../Components/NavBar";
import "../style/responsive.css"

function Contact(){
      return <>
        <div className="contact-heading">
  <h1>Get in Touch with Tripza – We're Here to Help</h1>
  <p>Tripza delivers elegant journeys to the world's finest destinations, crafted for comfort, sophistication, and unforgettable experiences.</p>
  <div className="contact-body">

      <div className="contact-image">
        <img src={ContactImg} alt="travel" />
      </div>

      <div className="form-panel">
        <h2>Get in Touch</h2>
        <p>Have a destination in mind? Our travel experts are ready to craft your perfect journey.</p>

        <div className="form-row">
          <div className="field">
            <label>First name</label>
            <input type="text" placeholder="Sarah" />
          </div>
          <div className="field">
            <label>Last name</label>
            <input type="text" placeholder="Johnson" />
          </div>
        </div>
        <div className="field">
          <label>Email address</label>
          <input type="email" placeholder="sarah@example.com" />
        </div>
        <div className="field">
          <label>Destination in mind</label>
          <select>
            <option value="" disabled>Select a region...</option>
            <option>Southeast Asia</option>
            <option>Europe</option>
            <option>Middle East</option>
            <option>South America</option>
            <option>Africa</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label>Your message</label>
          <textarea placeholder="Tell us about your dream trip..."></textarea>
        </div>
        <button className="submit-btn">Send Message</button>
      </div>

    </div>
</div>
    
</>
}
export default Contact;