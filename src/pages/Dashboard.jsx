import React from "react";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import DashboardStats from "../component/Dashboardstats";
import VehicleChart from "../component/VehicleChart";
import ActivityLog from "../component/ActivityLog";
import AlertAndStatus from "../component/AlertAndStatus";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <Header />

        {/* 🔥 BAGIAN STAT REALTIME */}
        <DashboardStats />

        <div className="chart-log-section">
          <div className="left-section">
            <VehicleChart />
            <ActivityLog />
          </div>

          <div className="right-section">
            <AlertAndStatus />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
