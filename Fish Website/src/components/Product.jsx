import React, { useState } from "react";
import "./Products.css";

// Ethernet images
import ethernet1 from "../assets/ethernet1.jpg";
import ethernet2 from "../assets/ethernet2.jpg";
import ethernet3 from "../assets/ethernet3.jpg";
import ethernet4 from "../assets/ethernet4.jpg";
import ethernet5 from "../assets/ethernet5.jpg";
import ethernet6 from "../assets/ethernet6.jpg";
import ethernet7 from "../assets/ethernet7.jpg";
import ethernet8 from "../assets/ethernet8.jpg";
import ethernet10 from "../assets/ethernet10.jpg";
import ethernet11 from "../assets/ethernet11.jpg";

// CCTV images
import cctv1 from "../assets/cctv1.jpg";
import cctv2 from "../assets/cctv2.jpg";
import cctv3 from "../assets/cctv3.jpg";
import cctv4 from "../assets/cctv4.jpg";
import cctv5 from "../assets/cctv5.jpg";
import cctv6 from "../assets/cctv6.jpg";
import cctv7 from "../assets/cctv7.jpg";
import cctv8 from "../assets/cctv8.jpg";
import cctv9 from "../assets/cctv9.jpg";
import cctv10 from "../assets/cctv10.jpg";
import cctv11 from "../assets/cctv11.jpg";
import cctv12 from "../assets/cctv12.jpg";
import cctv13 from "../assets/cctv13.jpg";

// CCTV Cables

import cctvcable2 from "../assets/cctvcable2.jpg";

import cctvcable4 from "../assets/cctvcable4.jpg";
import cctvcable5 from "../assets/cctvcable5.jpg";
import cctvcable6 from "../assets/cctvcable6.jpg";
import cctvcable7 from "../assets/cctvcable7.jpg";
import cctvcable8 from "../assets/cctvcable8.jpg";

const Products = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const products = [
    // Ethernet cables
    { id: 1, name: "Ethernet Cable 1", price: "Ksh 1500", oldPrice: "Ksh 2000", image: ethernet1 },
    { id: 2, name: "Ethernet Cable 2", price: "Ksh 1700", oldPrice: "Ksh 2200", image: ethernet2 },
    { id: 3, name: "Ethernet Cable 3", price: "Ksh 1900", oldPrice: "Ksh 2400", image: ethernet3 },
    { id: 4, name: "Ethernet Cable 4", price: "Ksh 2100", oldPrice: "Ksh 2600", image: ethernet4 },
    { id: 5, name: "Ethernet Cable 5", price: "Ksh 2300", oldPrice: "Ksh 2800", image: ethernet5 },
    { id: 6, name: "Ethernet Cable 6", price: "Ksh 2500", oldPrice: "Ksh 3000", image: ethernet6 },
    { id: 7, name: "Ethernet Cable 7", price: "Ksh 2700", oldPrice: "Ksh 3200", image: ethernet7 },
    { id: 8, name: "Ethernet Cable 8", price: "Ksh 2900", oldPrice: "Ksh 3400", image: ethernet8 },
    { id: 10, name: "Ethernet Cable 10", price: "Ksh 3300", oldPrice: "Ksh 3800", image: ethernet10 },
    { id: 11, name: "Ethernet Cable 11", price: "Ksh 3500", oldPrice: "Ksh 4000", image: ethernet11 },

    // CCTV Cameras
    { id: 12, name: "CCTV Camera 1", price: "Ksh 5000", oldPrice: "Ksh 5500", image: cctv1 },
    { id: 13, name: "CCTV Camera 2", price: "Ksh 5200", oldPrice: "Ksh 5700", image: cctv2 },
    { id: 14, name: "CCTV Camera 3", price: "Ksh 5400", oldPrice: "Ksh 5900", image: cctv3 },
    { id: 15, name: "CCTV Camera 4", price: "Ksh 5600", oldPrice: "Ksh 6100", image: cctv4 },
    { id: 16, name: "CCTV Camera 5", price: "Ksh 5800", oldPrice: "Ksh 6300", image: cctv5 },
    { id: 17, name: "CCTV Camera 6", price: "Ksh 6000", oldPrice: "Ksh 6500", image: cctv6 },
    { id: 18, name: "CCTV Camera 7", price: "Ksh 6200", oldPrice: "Ksh 6700", image: cctv7 },
    { id: 19, name: "CCTV Camera 8", price: "Ksh 6400", oldPrice: "Ksh 6900", image: cctv8 },
    { id: 20, name: "CCTV Camera 9", price: "Ksh 6600", oldPrice: "Ksh 7100", image: cctv9 },
    { id: 21, name: "CCTV Camera 10", price: "Ksh 6800", oldPrice: "Ksh 7300", image: cctv10 },
    { id: 22, name: "CCTV Camera 11", price: "Ksh 7000", oldPrice: "Ksh 7500", image: cctv11 },
    { id: 23, name: "CCTV Camera 12", price: "Ksh 7200", oldPrice: "Ksh 7700", image: cctv12 },
    { id: 24, name: "CCTV Camera 13", price: "Ksh 7400", oldPrice: "Ksh 7900", image: cctv13 },

    // CCTV Cables

    { id: 26, name: "CCTV Cable 2", price: "Ksh 4200", oldPrice: "Ksh 4700", image: cctvcable2 },
 
    { id: 28, name: "CCTV Cable 4", price: "Ksh 4600", oldPrice: "Ksh 5100", image: cctvcable4 },
    { id: 29, name: "CCTV Cable 5", price: "Ksh 4800", oldPrice: "Ksh 5300", image: cctvcable5 },
    { id: 30, name: "CCTV Cable 6", price: "Ksh 5000", oldPrice: "Ksh 5500", image: cctvcable6 },
    { id: 31, name: "CCTV Cable 7", price: "Ksh 5200", oldPrice: "Ksh 5700", image: cctvcable7 },
    { id: 32, name: "CCTV Cable 8", price: "Ksh 5400", oldPrice: "Ksh 5900", image: cctvcable8 },
  ];

  return (
    <div className="products-container">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <span className="offer-badge">Offer!</span>
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            onClick={() => setSelectedImage(product.image)}
          />
          <h3>{product.name}</h3>
          <p className="old-price">{product.oldPrice}</p>
          <p className="new-price">{product.price}</p>
          <button className="buy-btn">Buy Now</button>
        </div>
      ))}

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Preview" className="modal-image" />
        </div>
      )}
    </div>
  );
};

export default Products;
