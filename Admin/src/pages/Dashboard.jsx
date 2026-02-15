import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/login";
    return;
  }

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      console.log("TOKEN:", token); // 🔥 Add this

      const res = await axios.get(
        "http://localhost:8000/api/deliveries/admin-dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);
    } catch (error) {
      console.log("ERROR:", error.response?.data);
    }
  };

  fetchDashboard();
}, []);


  if (!data) return <h2>Loading...</h2>;

  return (
  <div>
    <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Total Customers</h3>
        <p className="text-2xl font-bold">{data.totalCustomers}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Active Subscriptions</h3>
        <p className="text-2xl font-bold">{data.activeSubscriptions}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Today Revenue</h3>
        <p className="text-2xl font-bold">₹{data.todayRevenue}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Monthly Revenue</h3>
        <p className="text-2xl font-bold">₹{data.monthlyRevenue}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Pending Customers</h3>
        <p className="text-2xl font-bold">{data.pendingCustomers}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500">Total Pending Amount</h3>
        <p className="text-2xl font-bold">
          ₹{data.totalPendingAmount}
        </p>
      </div>
    </div>
  </div>
);
}

const revenueData = [
  { name: "Mon", revenue: 1200 },
  { name: "Tue", revenue: 2100 },
  { name: "Wed", revenue: 800 },
  { name: "Thu", revenue: 1600 },
  { name: "Fri", revenue: 900 },
  { name: "Sat", revenue: 1700 },
  { name: "Sun", revenue: 1400 },
];

<div className="bg-white p-6 rounded-lg shadow mt-8">
  <h2 className="text-xl font-semibold mb-4">Weekly Revenue</h2>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={revenueData}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} />
    </LineChart>
  </ResponsiveContainer>
</div>


export default Dashboard;
