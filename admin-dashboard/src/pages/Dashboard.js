import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import api from "../services/api";

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchAnalytics();
    fetchOrders();
  }, []);

  const fetchAnalytics = async () => {
    const res = await api.get("/admin/sales");
    setAnalytics(res.data);
  };

  const fetchOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  const chartData = orders.map(order => ({
    token: order.token,
    sales: order.total
  }));

  return (
    <div style={{ padding: 20 }}>
      <h1>🍹 FRUTERIA Admin Dashboard</h1>

      {analytics && (
        <div>
          <h2>Total Sales: ₹{analytics.totalSales}</h2>
          <h2>Total Orders: {analytics.totalOrders}</h2>
          <h2>Free Juices: {analytics.totalFree}</h2>
        </div>
      )}

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <XAxis dataKey="token" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sales" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <h2>Recent Orders</h2>

      {orders.map(order => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ddd",
            padding: 10,
            marginTop: 10,
            borderRadius: 10
          }}
        >
          <p>Mobile: {order.mobile}</p>
          <p>Total: ₹{order.total}</p>
          <p>Token: {order.token}</p>
        </div>
      ))}
    </div>
  );
}