import { useEffect, useState } from "react";
import "./AlertAndStatus.css";

function AlertAndStatus() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const res = await fetch("http://localhost:5000/api/alerts");
        const data = await res.json();

        console.log("ALERTS FROM SERVER:", data);
        setAlerts(data);
      } catch (error) {
        console.error("Error fetching alerts:", error);
      }
    }

    fetchAlerts();
  }, []);

  return (
    <div className="right-section">

      {/* ALERT SECTION */}
      <div className="alerts">
        <h3>Aktivitas Terbaru</h3>

        <ul>
          {alerts.length > 0 ? (
            alerts.map((item) => (
              <li key={item.id}>

                {/* TOP ROW: Plat + Status */}
                <div className="alert-top">
                  <div className="alert-row">
                    <span className="emoji">🚗</span>
                    <strong className="alert-text">
                      {item.plat || "Plat tidak diketahui"}
                    </strong>
                  </div>

                  {/* BADGE STATUS */}
                  <span
                    className={`badge ${item.status?.toLowerCase()}`}
                  >
                    {item.status || "N/A"}
                  </span>
                </div>

                {/* kategori */}
                <span className="kategori-text">
                  ({item.kategori || "-"})
                </span>

                {/* Time */}
                <span className="time">{item.waktu}</span>
              </li>
            ))
          ) : (
            <li>Tidak ada aktivitas terbaru</li>
          )}
        </ul>
      </div>

      {/* STATUS DEVICE */}
      <div className="status">
        <h3>Status Device</h3>
        <ul>
          <li>📹 CCTV <span className="on">Connected</span></li>
          <li>🖥️ Server <span className="on">Connected</span></li>
          <li>🛰️ Sensor Pintu <span className="on">Connected</span></li>
          <li>🌐 Jaringan <span className="on">Connected</span></li>
        </ul>
      </div>

    </div>
  );
}

export default AlertAndStatus;
