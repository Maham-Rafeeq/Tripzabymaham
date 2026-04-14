import React from "react";
import "./NavBar.css";
import { Link } from "react-router-dom";
import Buttons from "./Buttons";
import { useState } from "react";

function Navbar(){

    return <>
        <div className="navdiv">
            <nav>
                <h1>Tripza</h1>
                <div className="link">
                    <ul>
                        <li><Link to="/" className="navlink">Home</Link></li>
                        <li><Link to="/services" className="navlink">Services</Link></li>
                        <li><Link to="/contact" className="navlink">Contact</Link></li>
                    </ul>
                </div>
                <div className="btn">
                    <Buttons text =" Try Now"/>
                </div>
            </nav>
        </div>
    </>
}
export default Navbar;