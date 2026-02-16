import React, { useEffect, useState } from "react";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./Datapenghuni.css";

const DataPenghuni = () => {
  const [dataPenghuni, setDataPenghuni] = useState([]);
  const [filterStatus, setFilterStatus] = useState("Semua");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios
      .get("http://localhost:5000/penghuni")
      .then((res) => setDataPenghuni(res.data))
      .catch((err) => {
        console.error("Gagal ambil data penghuni:", err);
        toast.error("❌ Gagal mengambil data penghuni!");
      });
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus data ini?");
    if (!konfirmasi) return;

    try {
      await axios.delete(`http://localhost:5000/penghuni/${id}`);
      toast.success("✅ Data penghuni berhasil dihapus!", {
        position: "top-right",
        autoClose: 2000,
      });
      fetchData();
    } catch (err) {
      console.error("Gagal hapus data penghuni:", err);
      toast.error("❌ Gagal menghapus data penghuni!");
    }
  };

  const filteredData =
    filterStatus === "Semua"
      ? dataPenghuni
      : dataPenghuni.filter((item) => item.status === filterStatus);

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Header />

        <div className="data-penghuni-container">

          {/* === HEADER ATAS: FILTER KIRI + TOMBOL TAMBAH KANAN === */}
          <div className="data-header">

            {/* KIRI */}
            <div className="header-left">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="dropdown-filter"
              >
                <option value="Semua">Semua</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* KANAN */}
            <div className="header-right">
              <button
                className="btn-add"
                onClick={() => (window.location.href = "/tambah-penghuni")}
              >
                + Data Penghuni
              </button>
            </div>

          </div>

          {/* === TABLE === */}
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nama Penghuni</th>
                  <th>Alamat Rumah</th>
                  <th>No Telepon</th>
                  <th>Tanggal Bergabung</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.nama}</td>
                      <td>{item.alamat}</td>
                      <td>{item.telp}</td>
                      <td>{item.tanggal_bergabung}</td>
                      <td>
                        <span
                          className={
                            item.status === "Active"
                              ? "status-active"
                              : "status-inactive"
                          }
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-action btn-edit"
                            onClick={() =>
                              (window.location.href = `/update-penghuni/${item.id}`)
                            }
                          >
                            <FaEdit /> Edit
                          </button>

                          <button
                            className="btn-action btn-delete"
                            onClick={() => handleDelete(item.id)}
                          >
                            <FaTrash /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      Tidak ada data penghuni.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default DataPenghuni;
