import React, { useState } from "react";
import personcard1 from "../assets/personcard1.jpg";
import personcard2 from "../assets/personcard2.jpg";
import personcard3 from "../assets/personcard3.jpg";
import personcard4 from "../assets/personcard4.jpg";
import "./Aboutus.css";

const Aboutus = () => {
  // Hook: track which card is hovered
  const [hoveredCard, setHoveredCard] = useState(null);

  // Data for the cards (cleaner than writing one by one)
  const cards = [
    {
      id: 1,
      img: personcard1,
      title: "Why We Started",
      text: "We were frustrated with cheap cables that broke after only a few weeks. We knew people deserved better."
    },
    {
      id: 2,
      img: personcard2,
      title: "Our Mission",
      text: "Our mission is simple — to deliver durable, affordable, and high-quality cables that you can always rely on."
    },
    {
      id: 3,
      img: personcard3,
      title: "Who We Serve",
      text: "From students, gamers, to businesses — our cables keep everyone connected."
    },
    {
      id: 4,
      img: personcard4,
      title: "Our Promise",
      text: "We're more than just a store. We're a bridge between you and the world — one strong connection at a time."
    }
  ];

  return (
    <div className="aboutus-container">
      {cards.map((card) => (
        <article
          key={card.id}
          className={`aboutus-card ${hoveredCard === card.id ? "hovered" : ""}`}
          onMouseEnter={() => setHoveredCard(card.id)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="image-wrapper">
            <img src={card.img} alt={card.title} />
            <div className="overlay"></div>
          </div>
          <h1>{card.title}</h1>
          <p>{card.text}</p>
        </article>
      ))}
    </div>
  );
};

export default Aboutus;
