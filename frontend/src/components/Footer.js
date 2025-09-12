import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#333",
        color: "white",
        padding: "20px",
        textAlign: "center",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h4>SpareZone</h4>
          <p>Sri Lanka’s Online Hub for Genuine Vehicle Spare Parts</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>
              <a href="/" style={{ color: "white", textDecoration: "none" }}>
                Home
              </a>
            </li>
            <li>
              <a
                href="/products"
                style={{ color: "white", textDecoration: "none" }}
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="/cart"
                style={{ color: "white", textDecoration: "none" }}
              >
                Cart
              </a>
            </li>
            <li>
              <a
                href="/contact"
                style={{ color: "white", textDecoration: "none" }}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <p>Email: info@sparezone.lk</p>
          <p>Phone: +94 123 456 789</p>
        </div>
      </div>
      <div
        style={{
          marginTop: "20px",
          borderTop: "1px solid #555",
          paddingTop: "10px",
        }}
      >
        <p>&copy; 2023 SpareZone. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
