import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import "./DataKendaraan.css";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import mobilMasuk from "../assets/icon/masuk.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DataKendaraan = () => {
  const [kendaraanList, setKendaraanList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [filterJenis, setFilterJenis] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const navigate = useNavigate();

  useEffect(() => {
    getKendaraan();
  }, []);

  // === Ambil data kendaraan dari backend ===
  const getKendaraan = () => {
    axios
      .get("http://localhost:5000/kendaraan")
      .then((res) => {
        setKendaraanList(res.data);
        setFilteredList(res.data);
      })
      .catch((err) => console.error("Gagal memuat data:", err));
  };

  // === Filter otomatis kalau dropdown berubah ===
  useEffect(() => {
    let data = kendaraanList;

    if (filterJenis !== "Semua") {
      data = data.filter((item) => {
        const jenis = item.jenis ? item.jenis.trim().toLowerCase() : "";
        return jenis === filterJenis.toLowerCase();
      });
    }

    if (filterStatus !== "Semua") {
      data = data.filter((item) => {
        const status = item.status ? item.status.trim().toLowerCase() : "";
        return status === filterStatus.toLowerCase();
      });
    }

    setFilteredList(data);
  }, [filterJenis, filterStatus, kendaraanList]);

  const handleAddKendaraan = () => {
    navigate("/tambah-kendaraan");
  };

  const handleEdit = (id) => {
    navigate(`/update-kendaraan/${id}`);
  };

  // === 🔥 Hapus kendaraan + tampilkan notifikasi ===
  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus data kendaraan ini?")) {
      try {
        await axios.delete(`http://localhost:5000/kendaraan/${id}`);
        toast.success("✅ Data kendaraan berhasil dihapus!", {
          position: "top-right",
          autoClose: 2000,
        });
        getKendaraan();
      } catch (err) {
        console.error("Gagal menghapus data:", err);
        toast.error("❌ Gagal menghapus data kendaraan!", {
          position: "top-right",
          autoClose: 2500,
        });
      }
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />

        <div className="data-container">
          <div className="data-header">
            <h2>Data Kendaraan</h2>
            <div className="header-right">
              <p className="update-text">
                Last updated: <span>{new Date().toLocaleTimeString()}</span>
              </p>
            </div>
          </div>

          {/* 🔹 Filter dropdown */}
          <div className="filter-section">
            <select
              value={filterJenis}
              onChange={(e) => setFilterJenis(e.target.value)}
            >
              <option value="Semua">Semua</option>
              <option value="Mobil">Mobil</option>
              <option value="Motor">Motor</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="Semua">Semua</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button className="add-btn" onClick={handleAddKendaraan}>
              <FaPlus /> Data Kendaraan
            </button>
          </div>

          {/* 🔹 Tabel kendaraan */}
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Gambar Kendaraan</th>
                  <th>Plat Nomor</th>
                  <th>Nama Pemilik</th>
                  <th>Kategori</th>
                  <th>Jenis</th>
                  <th>Warna</th>
                  <th>Status</th>
                  <th style={{ textAlign: "center" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredList.length > 0 ? (
                  filteredList.map((data) => (
                    <tr key={data.id}>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <img
                          src={
                            data.gambar
                              ? `http://localhost:5000/uploads/${data.gambar}`
                              : mobilMasuk
                          }
                          alt="Kendaraan"
                          className="vehicle-img"
                        />
                      </td>
                      <td>{data.plat}</td>
                      <td>{data.nama_penghuni || "-"}</td>
                      <td>{data.kategori}</td>
                      <td>{data.jenis}</td>
                      <td>{data.warna}</td>
                      <td>
                        <span
                          className={`status ${
                            data.status?.toLowerCase() === "active"
                              ? "active"
                              : "inactive"
                          }`}
                        >
                          ● {data.status}
                        </span>
                      </td>
                      <td className="aksi-cell">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(data.id)}
                        >
                          <FaEdit /> Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(data.id)}
                        >
                          <FaTrash /> Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" style={{ textAlign: "center" }}>
                      Tidak ada data kendaraan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 🔔 Komponen Toast */}
      <ToastContainer />
    </div>
  );
};

export default DataKendaraan;
