import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import Image1 from "../assets/1.png";
import Image2 from "../assets/2.jpg";
import Image3 from "../assets/3.jpg";
import Image4 from "../assets/4.png";
import Image5 from "./../assets/5.jpg";
import Image6 from "./../assets/6.jpg";
import Image7 from "./../assets/10.jpg";
import Image8 from "./../assets/9.jpg";
import "../layout.css";

function Ecom() {
    const { addToCart } = useContext(CartContext);
  const products = [
    {
      id: 1,
      name: "Samsung Smart TV",
      price: 18000,
      image: Image1
    },
    {
      id: 2,
      name: "Huawei Smart TV",
      price: 16000,
      image: Image2
    },
    {
      id: 3,
      name: "Amazon Fire TV",
      price: 20000,
      image: Image3
    },
    {
      id: 4,
      name: "LG Smart TV",
      price: 22000,
      image: Image4
    },
    {
      id: 5,
      name: "BOAT Zebduke 441",
      price: 25000,
      image: Image5
    },
    {
      id: 6,
      name: "Apple AirPods Pro",
      price: 28000,
      image: Image6
    },
    {
      id: 7,
      name: "JBL Charge 5",
      price: 15000,
      image: Image7
    },
    {
      id: 8,
      name: "Samsung Galaxy Headphones",
      price: 18000,
      image: Image8
    }
  ];

  return (
    <div className="container">
      <h1 className="ecom-title">Smart Electronics Store</h1>
      {/* WHAT WE OFFER SECTION */}
<section className="offer-section">
  <h2 className="offer-title">What We Offer</h2>

  <div className="offer-cards">
    <div className="offer-card">
      <h3>🚚 Fast Delivery</h3>
      <p>Quick and safe delivery to your doorstep across India.</p>
    </div>

    <div className="offer-card">
      <h3>💳 Secure Payments</h3>
      <p>100% secure payments with trusted payment gateways.</p>
    </div>

    <div className="offer-card">
      <h3>🔁 Easy Returns</h3>
      <p>Hassle-free returns within 7 days of delivery.</p>
    </div>

    <div className="offer-card">
      <h3>⭐ Quality Products</h3>
      <p>Top branded electronics with warranty and support.</p>
    </div>
  </div>
</section>
{/* PRODUCT CATEGORIES */}
<section className="category-section">
  <h2 className="category-title">Shop by Category</h2>

  <div className="category-cards">
    <div className="category-card">
      <h3>📺 Smart TVs</h3>
      <p>Latest LED, OLED & Android TVs</p>
    </div>

    <div className="category-card">
      <h3>🎧 Headphones</h3>
      <p>Wireless, Noise Cancelling & Gaming</p>
    </div>

    <div className="category-card">
      <h3>🔊 Speakers</h3>
      <p>Bluetooth, Home Theatre & Soundbars</p>
    </div>

    <div className="category-card">
      <h3>📱 Mobile Accessories</h3>
      <p>Chargers, Cables & Power Banks</p>
    </div>
  </div>
</section>


      <div className="products">

        {products.map(product => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} />
            <p>{product.name}</p>
            <p>₹{product.price}</p>
            
             <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ecom;
