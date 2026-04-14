import React from "react"
import { Routes, Route } from "react-router-dom"
import App from "../App"
import Contact from "../pages/Contact"
import Services from "../pages/Service"
import Navbar from "../Components/NavBar"
import Footer from "../Components/Footer"

function Routing() {
  return (
    <>
    <Navbar />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
      </Routes>
      <Footer />
    </>
  )
}

export default Routing