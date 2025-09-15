import React from "react";
import { Link } from "react-router-dom";
import "./Categories.css";

const Categories = () => {
  const cableTypes = [
    { name: "Ethernet Cables", path: "/products/ethernet" },
    { name: "CCTV Cables", path: "/products/cctv" },
    { name: "Fiber Optic Cables", path: "/products/fiber" },
    { name: "HDMI Cables", path: "/products/hdmi" },
    { name: "Power Cables", path: "/products/power" },
  ];

  return (
    <div className="categories-container">
      <div className="dropdown">
        <h1 className="dropdown-title">Categories ⬇</h1>
        <ul className="dropdown-menu">
          {cableTypes.map((cable, index) => (
            <li key={index}>
              <Link to={cable.path} className="dropdown-link">
                {cable.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Categories;
