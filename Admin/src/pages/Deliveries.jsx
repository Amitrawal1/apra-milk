import { useEffect, useState } from "react";
import axios from "axios";

function Deliveries() {
  const [deliveries, setDeliveries] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const fetchDeliveries = async () => {
    const res = await axios.get(
      "http://localhost:8000/api/deliveries/today",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setDeliveries(res.data);
  };

  const markDelivered = async (id) => {
    const extraQuantity = prompt("Enter extra quantity (if any):") || 0;

    await axios.put(
      `http://localhost:8000/api/deliveries/${id}`,
      { extraQuantity: Number(extraQuantity) },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    fetchDeliveries();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Today's Deliveries</h2>

      <ul>
        {deliveries.map((d) => (
          <li key={d._id}>
            {d.user.phone} — {d.product.name} — 
            {d.fixedQuantity + d.extraQuantity} L — 
            {d.delivered ? "Delivered" : "Pending"}

            {!d.delivered && (
              <button onClick={() => markDelivered(d._id)}>
                Mark Delivered
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Deliveries;
