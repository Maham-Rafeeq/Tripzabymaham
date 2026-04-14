import React from "react";
import "../style/style.css"
import Buttons from "../Components/Buttons"

function Home(){
  return(
    <div className="Header">
      <div >
        <header>
          <h1>Your Journey Begins Here with Tripza – Discover New Destinations</h1>
          <p>Tripza delivers elegant journeys to the world's finest destinations, crafted for comfort, sophistication, and unforgettable experiences.</p>
          <div className="search">
            <input type="text" placeholder="Search Destinations..." />
            <Buttons text="Search" />
          </div>
        </header>
      </div>
    </div>
  )
    
}
export default Home