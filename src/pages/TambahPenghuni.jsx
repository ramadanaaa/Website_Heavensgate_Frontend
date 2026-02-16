import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import axios from "axios";
import "./TambahKendaraan.css"; // biar gaya form-nya sama

// ✅ Import Toastify
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TambahPenghuni = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nama: "",
    alamat: "",
    telp: "",
    tanggal_bergabung: "",
    status: "Active",
  });

  // handle perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/penghuni", formData);

      // ✅ Notifikasi sukses
      toast.success("✅ Data penghuni berhasil ditambahkan!", {
        position: "top-right",
        autoClose: 2500,
        hideProgressBar: false,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });

      // Reset form
      setFormData({
        nama: "",
        alamat: "",
        telp: "",
        tanggal_bergabung: "",
        status: "Active",
      });

      // 🔁 Arahkan ke halaman penghuni setelah sedikit delay
      setTimeout(() => navigate("/penghuni"), 2700);
    } catch (err) {
      console.error(err);
      // ❌ Notifikasi gagal
      toast.error("❌ Gagal menambahkan data penghuni!", {
        position: "top-right",
        autoClose: 2500,
        hideProgressBar: false,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />

        <div className="form-container">
          <h2>Tambah Data Penghuni</h2>
          <form onSubmit={handleSubmit} className="kendaraan-form">
            <label>
              Nama Penghuni:
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Alamat Rumah:
              <input
                type="text"
                name="alamat"
                value={formData.alamat}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Nomor Telepon:
              <input
                type="text"
                name="telp"
                value={formData.telp}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Tanggal Bergabung:
              <input
                type="date"
                name="tanggal_bergabung"
                value={formData.tanggal_bergabung}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Status:
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>

            <button type="submit" className="submit-btn">
              Tambah Penghuni
            </button>
          </form>
        </div>
      </div>

      {/* ✅ Wadah untuk notifikasi Toastify */}
      <ToastContainer />
    </div>
  );
};

export default TambahPenghuni;
