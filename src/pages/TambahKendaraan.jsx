import React, { useState, useEffect } from "react";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import "./TambahKendaraan.css";
import axios from "axios";

// ✅ Import Toastify
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TambahKendaraan = () => {
  const [formData, setFormData] = useState({
    plat_nomor: "",
    penghuni_id: "",
    kategori: "",
    jenis: "",
    warna: "",
    status: "Active",
    gambar: null,
  });

  const [penghuniList, setPenghuniList] = useState([]);

  // 🔹 Ambil data penghuni dari server
  useEffect(() => {
    axios
      .get("http://localhost:5000/penghuni")
      .then((res) => setPenghuniList(res.data))
      .catch((err) => console.error("Gagal mengambil data penghuni:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      await axios.post("http://localhost:5000/kendaraan", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // ✅ Notifikasi sukses pakai Toastify
      toast.success("✅ Kendaraan berhasil ditambahkan!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });

      // Reset form setelah submit
      setFormData({
        plat_nomor: "",
        penghuni_id: "",
        kategori: "",
        jenis: "",
        warna: "",
        status: "Active",
        gambar: null,
      });
    } catch (err) {
      console.error(err);
      // ❌ Notifikasi error
      toast.error("❌ Gagal menambahkan kendaraan!", {
        position: "top-right",
        autoClose: 3000,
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
          <h2>Tambah Data Kendaraan</h2>
          <form onSubmit={handleSubmit} className="kendaraan-form">
            <label>
              Plat Nomor:
              <input
                type="text"
                name="plat_nomor"
                value={formData.plat_nomor}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Nama Penghuni:
              <select
                name="penghuni_id"
                value={formData.penghuni_id}
                onChange={handleChange}
                required
              >
                <option value="">Pilih Penghuni</option>
                {penghuniList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nama}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Kategori:
              <select
                name="kategori"
                value={formData.kategori}
                onChange={handleChange}
                required
              >
                <option value="">Pilih Kategori</option>
                <option value="Penghuni">Penghuni</option>
                <option value="Tamu">Tamu</option>
              </select>
            </label>

            <label>
              Jenis Kendaraan:
              <select
                name="jenis"
                value={formData.jenis}
                onChange={handleChange}
                required
              >
                <option value="">Pilih Jenis</option>
                <option value="Mobil">Mobil</option>
                <option value="Motor">Motor</option>
              </select>
            </label>

            <label>
              Warna:
              <input
                type="text"
                name="warna"
                value={formData.warna}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Upload Gambar:
              <input
                type="file"
                name="gambar"
                accept="image/*"
                onChange={handleChange}
                required
              />
            </label>

            <button type="submit" className="submit-btn">
              Simpan Data
            </button>
          </form>
        </div>
      </div>

      {/* ✅ Wadah Toastify */}
      <ToastContainer />
    </div>
  );
};

export default TambahKendaraan;
