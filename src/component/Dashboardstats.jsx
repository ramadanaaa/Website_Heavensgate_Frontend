import React, { useEffect, useState } from "react";
import StatCard from "./StatCard";
import { FaCarSide, FaSignInAlt, FaSignOutAlt, FaExclamationCircle } from "react-icons/fa";

function DashboardStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/stats")
      .then((res) => res.json())
      .then((data) => {
        console.log("STATS:", data);
        setStats(data);
      })
      .catch((err) => console.log(err));
  }, []);

  if (!stats) return <p>Loading statistik...</p>;

  return (
    <div className="stats-section">
      <StatCard
        color="#2F80ED"
        icon={<FaCarSide />}
        title="Total Kendaraan Terdaftar"
        value={stats.kendaraanTerdaftar}
      />

      <StatCard
        color="#27AE60"
        icon={<FaSignInAlt />}
        title="Kendaraan Masuk Hari Ini"
        value={stats.kendaraanMasuk}
      />

      <StatCard
        color="#EB5757"
        icon={<FaSignOutAlt />}
        title="Kendaraan Keluar Hari Ini"
        value={stats.kendaraanKeluar}
      />

      <StatCard
        color="#9B51E0"
        icon={<FaExclamationCircle />}
        title="Kendaraan Tak Dikenal"
        value={stats.kendaraanUnknown}
      />
    </div>
  );
}

export default DashboardStats;
