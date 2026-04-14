import React from "react";
import Servive1 from "../assets/service1.png"
import Servive2 from "../assets/service2.png"
import Servive3 from "../assets/service3.png"
import Servive4 from "../assets/service4.png"
import "../style/service.css"
// import "../style/responsive.css"

function Service() {   
    return (
        <div className="service-main">
        <div className="service">
            <div className="servive-des">
                <div className="h1-top">
              <span>Best Places For You</span>
            <h1>World Tourism</h1>
              </div>
            <p>“Tripza helps you discover amazing destinations, we make travel simple, smart and unforgettable.”</p>
            </div>
          <div className="card-main">
            <div className="service-card--grid">
                <div className="service-card">
                    <div className="service-bg">
                        <img src={Servive3} alt="travel"/>
                    </div>  
                    <div className="service-content">
                       <p>Western Europe, France</p>
                        <h1>Paris City</h1>
                    </div>
            </div>
                <div className="service-card">
                    <div className="service-bg">
                        <img src={Servive2} alt="travel"/>
                    </div>  
                    <div className="service-content">
                        <p>Middle East, UAE</p>
                        <h1>Dubai Marina</h1>
                    </div>
            </div>
        </div>
            <div className="service-card--grid2">
                <div className="service-card">
                    <div className="service-bg">
                        <img src={Servive1} alt="travel"/>
                    </div>  
                    <div className="service-content">
                       <p>Southeast Asia, Indonesia</p>
                        <h1>Bali Beach</h1>
                    </div>
            </div>
                <div className="service-card">
                    <div className="service-bg">
                        <img src={Servive4} alt="travel"/>
                    </div>  
                    <div className="service-content">
                        <p>Southern Europe, Greece</p>
                        <h1>Santorini Island</h1>
                    </div>
            </div>
        </div>
        </div>
        </div>
        </div>
    )
}
export default Service;