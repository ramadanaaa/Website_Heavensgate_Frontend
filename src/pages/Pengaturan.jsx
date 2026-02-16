import React, { useState } from "react";
import Sidebar from "../component/Sidebar";
import Header from "../component/Header";
import "./Pengaturan.css";

function Pengaturan() {
  const [activeMenu, setActiveMenu] = useState("sistem");

  return (
    <div className="main-layout">
      <Sidebar />

      <div className="main-content">
        <Header />
        <div className="settings-container">
          <h2>⚙️ Pengaturan Sistem</h2>
          <p>Atur preferensi dan konfigurasi sistem admin di sini.</p>

          <div className="settings-inner">
            {/* === SIDEBAR KIRI === */}
            <div className="settings-sidebar">
              <ul>
                <li
                  className={activeMenu === "sistem" ? "active" : ""}
                  onClick={() => setActiveMenu("sistem")}
                >
                  Sistem & Identitas
                </li>
                <li
                  className={activeMenu === "akun" ? "active" : ""}
                  onClick={() => setActiveMenu("akun")}
                >
                  Akun Admin
                </li>
                <li
                  className={activeMenu === "tampilan" ? "active" : ""}
                  onClick={() => setActiveMenu("tampilan")}
                >
                  Tampilan Dashboard
                </li>
                <li
                  className={activeMenu === "notifikasi" ? "active" : ""}
                  onClick={() => setActiveMenu("notifikasi")}
                >
                  Notifikasi & Log
                </li>
                <li
                  className={activeMenu === "keamanan" ? "active" : ""}
                  onClick={() => setActiveMenu("keamanan")}
                >
                  Keamanan Sistem
                </li>
                <li
                  className={activeMenu === "tools" ? "active" : ""}
                  onClick={() => setActiveMenu("tools")}
                >
                  Tools Tambahan
                </li>
              </ul>
            </div>

            {/* === KONTEN KANAN === */}
            <div className="settings-content">
              {/* SISTEM & IDENTITAS */}
              {activeMenu === "sistem" && (
                <div className="settings-section">
                  <h3>🧩 Sistem & Identitas Aplikasi</h3>
                  <label>Nama Sistem</label>
                  <input type="text" placeholder="Smart Vehicle Monitor" />

                  <label>Logo / Favicon</label>
                  <input type="file" />

                  <label>Teks Footer</label>
                  <input type="text" placeholder="© 2025 FroneTzy Indonesia" />

                  <label>Format Tanggal</label>
                  <select>
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                  </select>

                  <label>Zona Waktu</label>
                  <select>
                    <option>Asia/Jakarta (GMT+7)</option>
                    <option>Asia/Singapore (GMT+8)</option>
                    <option>UTC</option>
                  </select>

                  <hr />
                  <button>Backup Database</button>
                  <button className="danger">Restore Database</button>
                </div>
              )}

              {/* AKUN ADMIN */}
              {activeMenu === "akun" && (
                <div className="settings-section">
                  <h3>🧑‍💻 Akun Admin</h3>
                  <label>Username</label>
                  <input type="text" placeholder="admin123" />

                  <label>Email</label>
                  <input type="email" placeholder="admin@email.com" />

                  <label>Foto Profil</label>
                  <input type="file" />

                  <label>Password Baru</label>
                  <input type="password" placeholder="••••••••" />

                  <p className="info-text">Login terakhir: 11 Nov 2025, 09:23</p>
                  <button>Simpan Perubahan</button>
                </div>
              )}

              {/* TAMPILAN DASHBOARD */}
              {activeMenu === "tampilan" && (
                <div className="settings-section">
                  <h3>🎨 Tampilan Dashboard</h3>
                  <label>Tema Warna</label>
                  <select>
                    <option>Default (Biru)</option>
                    <option>Hijau</option>
                    <option>Abu-abu</option>
                    <option>Merah</option>
                  </select>

                  <label>Mode Tampilan</label>
                  <select>
                    <option>Terang ☀️</option>
                    <option>Gelap 🌙</option>
                  </select>

                  <label>Ukuran Kartu Statistik</label>
                  <select>
                    <option>Kecil</option>
                    <option>Besar</option>
                  </select>

                  <label>Jumlah Data Log per Halaman</label>
                  <input type="number" defaultValue={10} />

                  <button>Simpan Tampilan</button>
                </div>
              )}

              {/* NOTIFIKASI */}
              {activeMenu === "notifikasi" && (
                <div className="settings-section">
                  <h3>📢 Notifikasi & Log Aktivitas</h3>
                  <label>Notifikasi Real-time</label>
                  <select>
                    <option>Aktif</option>
                    <option>Nonaktif</option>
                  </select>

                  <label>Suara Notifikasi</label>
                  <select>
                    <option>Default</option>
                    <option>Beep</option>
                    <option>Pop</option>
                    <option>Silent</option>
                  </select>

                  <hr />
                  <button>Tampilkan Semua Log</button>
                  <button className="danger">Bersihkan Log</button>
                </div>
              )}

              {/* KEAMANAN */}
              {activeMenu === "keamanan" && (
                <div className="settings-section">
                  <h3>🔐 Keamanan Sistem</h3>
                  <label>Auto Logout Setelah</label>
                  <select>
                    <option>15 Menit</option>
                    <option>30 Menit</option>
                    <option>60 Menit</option>
                  </select>

                  <label>Enkripsi Backup</label>
                  <select>
                    <option>Aktif</option>
                    <option>Nonaktif</option>
                  </select>

                  <hr />
                  <button>Reset Semua Session</button>
                  <button className="danger">Reset ke Default</button>
                </div>
              )}

              {/* TOOLS TAMBAHAN */}
              {activeMenu === "tools" && (
                <div className="settings-section">
                  <h3>🧰 Tools Tambahan</h3>
                  <button>Aktifkan Maintenance Mode</button>
                  <button>Test Koneksi Database</button>
                  <button>Export Semua Data ke Excel</button>
                  <hr />
                  <p>Versi Aplikasi: v1.0.0 (Build 2025-11)</p>
                  <button>Cek Pembaruan</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pengaturan;
