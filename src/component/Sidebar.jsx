import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation(); // biar tau halaman aktif

  return (
    <div className="sidebar">
      <h2 className="logo">🚘 GATESMART</h2>
      <ul>
       <li className={location.pathname === "/dashboard" ? "active" : ""}>
          <Link to="/dashboard">🏠 Dashboard</Link>
          </li>
        <li className={location.pathname === "/kendaraan" ? "active" : ""}>
          <Link to="/kendaraan">🚗 Data Kendaraan</Link>
        </li>
        <li className={location.pathname === "/penghuni" ? "active" : ""}>
          <Link to="/penghuni">👥 Data Penghuni</Link>
        </li>
        <li className={location.pathname === "/log" ? "active" : ""}>
          <Link to="/log">📜 Log Akses</Link>
        </li>
        <li className={location.pathname === "/pengaturan" ? "active" : ""}>
          <Link to="/pengaturan">⚙️ Pengaturan</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
