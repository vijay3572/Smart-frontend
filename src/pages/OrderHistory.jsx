import { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/orders/${user.id}/`)
      .then(res => res.json())
      .then(setOrders);
  }, []);

  return (
    <div>
      <h2>My Orders</h2>

      {orders.map(o => (
        <div key={o.id}>
          <h3>₹{o.total} ({o.payment})</h3>
          {o.items.map(i => (
            <p key={i.id}>{i.product_name} x {i.quantity}</p>
          ))}
        </div>
      ))}
    </div>
  );
}