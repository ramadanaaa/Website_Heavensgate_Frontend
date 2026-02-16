import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./UpdatePenghuni.css";

const UpdatePenghuni = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [penghuni, setPenghuni] = useState({
    nama: "",
    alamat: "",
    telp: "",
    tanggal_bergabung: "",
    status: "Active",
  });

  useEffect(() => {
    axios
      .get(`http://localhost:5000/penghuni/${id}`)
      .then((res) => setPenghuni(res.data))
      .catch((err) => {
        console.error("Gagal ambil data penghuni:", err);
        toast.error("Gagal mengambil data penghuni!");
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPenghuni({ ...penghuni, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/penghuni/${id}`, penghuni)
      .then(() => {
        toast.success("✅ Data penghuni berhasil diperbarui!", {
          position: "top-right",
          autoClose: 2000,
        });

        // Delay sedikit sebelum pindah halaman
        setTimeout(() => navigate("/datapenghuni"), 2000);
      })
      .catch((err) => {
        console.error("Gagal update data:", err);
        toast.error("❌ Gagal memperbarui data penghuni!");
      });
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="form-container">
          <h2>Update Data Penghuni</h2>
          <form onSubmit={handleSubmit} className="form-update">
            <div className="form-group">
              <label>Nama Penghuni</label>
              <input
                type="text"
                name="nama"
                value={penghuni.nama}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Alamat Rumah</label>
              <input
                type="text"
                name="alamat"
                value={penghuni.alamat}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>No Telepon</label>
              <input
                type="text"
                name="telp"
                value={penghuni.telp}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Tanggal Bergabung</label>
              <input
                type="date"
                name="tanggal_bergabung"
                value={penghuni.tanggal_bergabung}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={penghuni.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="button-group">
              <button type="submit" className="btn-submit">
                Simpan Perubahan
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => navigate("/datapenghuni")}
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Container buat notifikasi */}
      <ToastContainer />
    </div>
  );
};

export default UpdatePenghuni;
