import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./component/Sidebar";
import Dashboard from "./pages/Dashboard";
import DataKendaraan from "./pages/DataKendaraan";
import DataPenghuni from "./pages/Datapenghuni";
import LogAkses from "./pages/LogAkses";
import Pengaturan from "./pages/Pengaturan";
import TambahKendaraan from "./pages/TambahKendaraan";
import UpdateKendaraan from "./pages/UpdateKendaraan";
import TambahPenghuni from "./pages/TambahPenghuni";
import UpdatePenghuni from "./pages/UpdatePenghuni";
import Login from "./pages/Login";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman awal redirect ke login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Halaman login (tanpa sidebar) */}
        <Route path="/login" element={<Login />} />

        {/* Layout utama dengan sidebar */}
        <Route
          path="/*"
          element={
            <div className="layout">
              <Sidebar />
              <div className="content">
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="kendaraan" element={<DataKendaraan />} />
                  <Route path="penghuni" element={<DataPenghuni />} />
                  <Route path="log" element={<LogAkses />} />
                  <Route path="pengaturan" element={<Pengaturan />} />
                  <Route path="tambah-kendaraan" element={<TambahKendaraan />} />
                  <Route path="update-kendaraan/:id" element={<UpdateKendaraan />} />
                  <Route path="tambah-penghuni" element={<TambahPenghuni />} />
                  <Route path="update-penghuni/:id" element={<UpdatePenghuni />} />
                </Routes>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
