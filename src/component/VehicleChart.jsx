import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

function VehicleChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/dashboard/chart")
      .then(res => res.json())
      .then(raw => {
        const fixed = raw.map(item => ({
          month: item.month,
          Masuk: Number(item.Masuk),
          Keluar: Number(item.Keluar),
          TakDikenal: Number(item.TakDikenal)
        }));
        setData(fixed);
      })
      .catch(err => console.error("Error fetching chart data:", err));
  }, []);

  return (
    <div className="chart-container">
      <h3>Grafik Kendaraan</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="Masuk" stroke="#27ae60" strokeWidth={2} />
          <Line type="monotone" dataKey="Keluar" stroke="#eb5757" strokeWidth={2} />
          <Line type="monotone" dataKey="TakDikenal" stroke="#9b51e0" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default VehicleChart;
