import React, { useState, useEffect } from "react";
import Header from "../component/Header";
import mobilMasuk from "../assets/icon/masuk.png";
import "./LogAkses.css";

const LogAkses = () => {
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [dataLog, setDataLog] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetch("http://localhost:5000/gate/log")
      .then((res) => res.json())
      .then((data) => {
        setDataLog(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error fetching log:", err);
        setLoading(false);
      });
  }, []);

  // Filter
  const filteredData =
    filterStatus === "Semua"
      ? dataLog
      : dataLog.filter((item) => item.status === filterStatus);

  // Total pages
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  // Ambil data berdasarkan halaman
  const indexStart = (currentPage - 1) * itemsPerPage;
  const indexEnd = indexStart + itemsPerPage;
  const currentData = filteredData.slice(indexStart, indexEnd);

  // Ganti halaman
  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  // Reset halaman ke 1 setiap kali filter berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [filterStatus]);

  return (
    <div className="main-content">
      <Header />

      <div className="logakses-container">
        <div className="logakses-header">
          <h2>Log Akses</h2>

          <div className="header-actions">

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="dropdown-filter"
            >
              <option value="Semua">Semua</option>
              <option value="Masuk">Masuk</option>
              <option value="Keluar">Keluar</option>
            </select>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <p>Memuat data...</p>
        ) : (
          <>
            {/* TABLE */}
            <div className="table-wrapper">
              <table className="logakses-table">
                <thead>
                  <tr>
                    <th>Gambar Kendaraan</th>
                    <th>Plat Nomor</th>
                    <th>Waktu</th>
                    <th>Pemilik</th>
                    <th>Kategori</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {currentData.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <img
                          src={item.gambar ? item.gambar : mobilMasuk}
                          alt="Kendaraan"
                          className="car-image"
                        />
                      </td>
                      <td>{item.plat}</td>
                      <td>{item.waktu}</td>
                      <td>{item.pemilik}</td>
                      <td>{item.kategori}</td>

                      <td>
                        <span
                          className={`status-badge ${
                            item.status === "Masuk"
                              ? "status-masuk"
                              : "status-keluar"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td>
                        <button className="btn-detail">Detail</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Prev
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  className={`page-number ${
                    currentPage === index + 1 ? "active" : ""
                  }`}
                  onClick={() => goToPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              <button
                className="page-btn"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LogAkses;
