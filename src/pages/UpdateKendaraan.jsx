import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import "./TambahKendaraan.css";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const UpdateKendaraan = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    plat: "",
    kategori: "",
    jenis: "",
    warna: "",
    status: "Active",
    penghuni_id: "",
    gambar: null,
  });

  const [gambarLama, setGambarLama] = useState(null);
  const [penghuniList, setPenghuniList] = useState([]);

  // 🔹 Ambil daftar penghuni
  useEffect(() => {
    axios
      .get("http://localhost:5000/penghuni")
      .then((res) => setPenghuniList(res.data))
      .catch((err) => console.error("Gagal ambil data penghuni:", err));
  }, []);

  // 🔹 Ambil data kendaraan
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/kendaraan/${id}`);
        setFormData({
          plat: res.data.plat || "",
          kategori: res.data.kategori || "",
          jenis: res.data.jenis || "",
          warna: res.data.warna || "",
          status: res.data.status || "Active",
          penghuni_id: res.data.penghuni_id || "",
          gambar: null,
        });
        setGambarLama(res.data.gambar);
      } catch (err) {
        console.error(err);
        toast.error("❌ Gagal mengambil data kendaraan!");
      }
    };
    fetchData();
  }, [id]);

  // 🔹 Handle input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // 🔹 Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      const res = await axios.put(`http://localhost:5000/kendaraan/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("✅ Data kendaraan berhasil diperbarui!", {
        position: "top-right",
        autoClose: 2500,
      });

      // 🔸 Redirect setelah delay biar notif sempat muncul
      setTimeout(() => navigate("/kendaraan"), 2500);
    } catch (err) {
      console.error(err);
      toast.error("❌ Gagal memperbarui data kendaraan!");
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="form-container">
          <h2>Update Data Kendaraan</h2>
          <form onSubmit={handleSubmit} className="kendaraan-form">
            <label>
              Plat Nomor:
              <input
                type="text"
                name="plat"
                value={formData.plat}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Pemilik (Penghuni):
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

            <label>
              Upload Gambar (opsional):
              <input
                type="file"
                name="gambar"
                accept="image/*"
                onChange={handleChange}
              />
            </label>

            {gambarLama && (
              <div className="preview-container">
                <p>Gambar saat ini:</p>
                <img
                  src={`http://localhost:5000/uploads/${gambarLama}`}
                  alt="Kendaraan"
                  className="preview-img"
                />
              </div>
            )}

            <button type="submit" className="submit-btn">
              Update Data
            </button>
          </form>
        </div>
      </div>

      {/* 🔔 Komponen Toast */}
      <ToastContainer />
    </div>
  );
};

export default UpdateKendaraan;
