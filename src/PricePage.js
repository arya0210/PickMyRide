import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import bikeImg from "./images/bike.png";
import autoImg from "./images/auto.png";
import carImg from "./images/car.png";
import rapidoLogo from "./images/rapido.png";
import olaLogo from "./images/ola.png";
import uberLogo from "./images/uber.png";
import backgroundImage from "./images/background.png";
import "./PricePage.css";

function PricePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [prices, setPrices] = useState(null);

  // Extract passed data
  const { pickup = "Not provided", drop = "Not provided", ride = "bike" } =
    location.state || {};

  // Select image based on ride type
  const rideImage =
    ride === "car" ? carImg : ride === "auto" ? autoImg : bikeImg;

  // Fetch prices and deep links from backend
  useEffect(() => {
    const fetchPricesAndLinks = async () => {
      try {
        const response = await fetch("http://localhost:5000/getDeepLinks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pickup, drop, vehicle: ride }),
        });

        const data = await response.json();

        // Dummy prices (replace with real prices if available later)
        const formattedPrices = [
          { company: "Rapido", logo: rapidoLogo, vehicle: ride, img: rideImage, price: Math.floor(Math.random() * 100 + 50), link: data.rapido },
          { company: "Ola", logo: olaLogo, vehicle: ride, img: rideImage, price: Math.floor(Math.random() * 150 + 100), link: data.ola },
          { company: "Uber", logo: uberLogo, vehicle: ride, img: rideImage, price: Math.floor(Math.random() * 120 + 80), link: data.uber },
        ];

        setPrices(formattedPrices);
      } catch (error) {
        console.error("Error fetching deep links:", error);
      }
    };

    fetchPricesAndLinks();
  }, [pickup, drop, ride, rideImage]);

  // Determine the cheapest ride
  const cheapestRide = prices
    ? prices.reduce((prev, curr) =>
        curr.price < prev.price ? curr : prev
      )
    : null;

  const handleBack = () => navigate("/");

  return (
    <div
      className="price-container"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <h1 className="title">Ride Fare Comparison</h1>

      {/* Pickup & Drop Section */}
      <div className="pickup-drop-card">
        <table className="pickup-drop-table">
          <tbody>
            <tr>
              <td>
                <span className="pickup-drop-label">Pickup Location:</span>{" "}
                {pickup}
              </td>
            </tr>
            <tr>
              <td>
                <span className="pickup-drop-label">Drop Location:</span> {drop}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Price Table */}
      {prices ? (
        <table className="price-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Vehicle</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {prices.map((item, index) => (
              <tr key={index}>
                <td>
                  <img
                    src={item.logo}
                    alt={item.company}
                    className="company-logo"
                  />
                  <p>{item.company}</p>
                </td>
                <td>
                  <img src={item.img} alt={item.vehicle} className="vehicle-img" />
                  <p className="vehicle-name">{item.vehicle}</p>
                </td>
                <td>₹{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Loading prices...</p>
      )}

      {/* Book Ride Button for Cheapest Ride */}
      {cheapestRide && (
        <a
          href={cheapestRide.link}
          target="_blank"
          rel="noreferrer"
          className="book-btn"
        >
          <img
            src={cheapestRide.logo}
            alt={cheapestRide.company}
            className="book-logo"
          />
          <span className="book-text">
            Book {cheapestRide.company} Ride (₹{cheapestRide.price})
          </span>
        </a>
      )}

      {/* Back Button */}
      <button onClick={handleBack} className="back-btn">
        ← Back to Home
      </button>
    </div>
  );
}

export default PricePage;
