import React, { useEffect, useState } from "react";
import "./ActivityLog.css";

import mobilMasuk from "../assets/icon/masuk.png";
import mobilKeluar from "../assets/icon/keluar.png";
import mobilUnknown from "../assets/icon/unknown.png";

const iconMap = {
  "Mobil Masuk": mobilMasuk,
  "Mobil Keluar": mobilKeluar,
  "Tidak Dikenal": mobilUnknown,
};

function LogActivity() {
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10; // bisa kamu ganti bebas

  const getLogs = () => {
    fetch(`http://localhost:5000/api/logs?page=${page}&limit=${limit}`)
  .then((res) => res.json())
  .then((data) => {
  console.log("API RESPONSE:", data); // debug

  const arrayData = Array.isArray(data.data) ? data.data : data;

  const updated = arrayData.map((item) => ({
    ...item,
    gambar: iconMap[item.aktivitas] || mobilUnknown,
  }));

  setLogs(updated);
  setTotalPages(data.totalPages || 1);
})
  .catch((err) => console.log(err));
  };

  useEffect(() => {
    getLogs();
  }, [page]); // refresh setiap page berubah

  return (
    <div className="log-container">
      <h3>Log Aktivitas</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Waktu</th>
              <th>Aktivitas</th>
              <th>Plat Nomor</th>
              <th>Nama Pemilik</th>
              <th>Kategori</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>
                  <img src={log.gambar} alt="icon" className="car-icon" />
                </td>
                <td>{log.waktu}</td>
                <td>{log.aktivitas}</td>
                <td>{log.plat}</td>
                <td>{log.pemilik}</td>
                <td
                  className={
                    log.kategori === "Warga"
                      ? "kategori warga"
                      : "kategori unknown"
                  }
                >
                  {log.kategori}
                </td>
                <td
                  className={
                    log.status === "Berhasil"
                      ? "status success"
                      : "status failed"
                  }
                >
                  {log.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          ⬅ Prev
        </button>

        <span>
          Halaman {page} dari {totalPages}
        </span>

        <button
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default LogActivity;
