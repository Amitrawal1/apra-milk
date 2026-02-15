import { useEffect, useState } from "react";
import axios from "axios";

function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    productId: "",
    fixedQuantity: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchSubscriptions();
    fetchProducts();
  }, []);

  const fetchSubscriptions = async () => {
    const res = await axios.get(
      "http://localhost:8000/api/subscriptions/my",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setSubscriptions(res.data);
  };

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:8000/api/products");
    setProducts(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createSubscription = async () => {
    await axios.post(
      "http://localhost:8000/api/subscriptions",
      form,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    fetchSubscriptions();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Subscriptions</h2>

      <div>
        <select name="productId" onChange={handleChange}>
          <option>Select Product</option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          name="fixedQuantity"
          placeholder="Daily Quantity"
          onChange={handleChange}
        />

        <button onClick={createSubscription}>
          Create Subscription
        </button>
      </div>

      <hr />

      <ul>
        {subscriptions.map((s) => (
          <li key={s._id}>
            {s.product.name} - {s.fixedQuantity} per day
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Subscriptions;
