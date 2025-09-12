import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchOrders = async () => {
      // Assume there's an orders endpoint
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchCart = async () => {
      // Assume cart is stored locally or in backend
      const cartItems = JSON.parse(localStorage.getItem("cart") || "[]");
      setCart(cartItems);
    };

    fetchUserData();
    fetchOrders();
    fetchCart();
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>User Profile</h1>
      <div style={{ marginBottom: "20px" }}>
        <h2>Personal Details</h2>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Phone:</strong> {user.phone || "Not provided"}
        </p>
        <p>
          <strong>Address:</strong> {user.address || "Not provided"}
        </p>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h2>Order History</h2>
        {orders.length > 0 ? (
          <ul>
            {orders.map((order) => (
              <li key={order.id}>
                Order #{order.id} - Status: {order.status} - Total:{" "}
                {order.total}
              </li>
            ))}
          </ul>
        ) : (
          <p>No orders yet.</p>
        )}
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h2>Items in Cart</h2>
        {cart.length > 0 ? (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - Quantity: {item.quantity}
              </li>
            ))}
          </ul>
        ) : (
          <p>Cart is empty.</p>
        )}
      </div>
    </div>
  );
};

export default Profile;
