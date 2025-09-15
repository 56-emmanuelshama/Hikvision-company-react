import React from "react";
import people1 from "../assets/people1.jpg"; // make sure your image is here
import "./Home.css"; // external CSS file

const Home = () => {
  return (
    <div className="hero">
      <img src={people1} alt="Peoples" className="hero-image" />
      <div className="overlay"></div>
      <div className="hero-text">
        <h1>Stay Connected with Quality Cables You Can Trust.</h1>
        <h2>Strong Connections, Simple Solutions.</h2>
      </div>
    </div>
  );
};

export default Home;
