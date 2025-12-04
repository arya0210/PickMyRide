import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

// Import images
import bikeImg from "./images/bike.png";
import autoImg from "./images/auto.png";
import carImg from "./images/car.png";
import backgroundImage from "./images/background.png";

// Company logos
import rapidoLogo from "./images/rapido.png";
import olaLogo from "./images/ola.png";
import uberLogo from "./images/uber.png";

function App() {
  const [selectedRide, setSelectedRide] = useState("");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const navigate = useNavigate();

  const rides = [
    { name: "bike", img: bikeImg },
    { name: "auto", img: autoImg },
    { name: "car", img: carImg },
  ];

  const handleRideSelect = (rideName) => {
    setSelectedRide(rideName);
  };

  const handleCheckClick = () => {
    if (!pickup || !drop || !selectedRide) {
      alert("Please enter pickup, drop, and select a ride!");
      return;
    }

    // ✅ Navigate to PricePage and send data properly
    navigate("/price", {
      state: {
        pickup,
        drop,
        ride: selectedRide,
      },
    });
  };

  return (
    <div
      className="container"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      <h1
  style={{
    fontSize: "3.5rem",
    fontWeight: "800",
    color: "#ffb347", // soft peach-gold tone
    letterSpacing: "2px",
    textAlign: "center",
    marginBottom: "30px",
    textShadow: "0 0 12px rgba(255, 179, 71, 0.8), 0 0 25px rgba(255, 140, 0, 0.5)",
  }}
>
  PickMyRide
</h1>


      {/* Pickup & Drop Inputs */}
      <div className="input-box">
        <input
          type="text"
          placeholder="Pickup Location"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
        />
        <input
          type="text"
          placeholder="Drop Location"
          value={drop}
          onChange={(e) => setDrop(e.target.value)}
        />
      </div>

      {/* Ride Selection */}
      <div className="ride-buttons">
        {rides.map((ride) => (
          <div
            key={ride.name}
            className={`ride-button ${
              selectedRide === ride.name ? "selected" : ""
            }`}
            onClick={() => handleRideSelect(ride.name)}
          >
            <img src={ride.img} alt={ride.name} />
            <span className="ride-name">
              {ride.name.charAt(0).toUpperCase() + ride.name.slice(1)}
            </span>
          </div>
        ))}
      </div>

      {/* Check Prices Button */}
      <button className="check-price-btn" onClick={handleCheckClick}>
        Check Prices
      </button>
<p
  style={{
    textAlign: "center",
    fontSize: "1.6rem",
    fontWeight: "600",
    color: "#fff5ee",
    textShadow: "0 0 10px #1cb035ff, 0 0 20px #10961eff, 0 0 30px #0c6c32ff",
    marginTop: "25px",
    marginBottom: "20px",
    letterSpacing: "1px",
  }}
>
  Compare prices from your favorite apps below 👇
</p>

      {/* 🚗 Company Logos Row */}
      <div className="company-logos">
        <img src={rapidoLogo} alt="Rapido" className="company-circle" />
        <img src={olaLogo} alt="Ola" className="company-circle" />
        <img src={uberLogo} alt="Uber" className="company-circle" />
      </div>

      
     </div>
  );
}

export default App;
