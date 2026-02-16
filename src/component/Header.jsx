import React, { useEffect, useState } from "react";
import "./Header.css";

const Header = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <header className="header">
      <div className="header-left">
        <h2>Dashboard Overview</h2>
        <p>Welcome back! Here’s what’s happening with your system.</p>
      </div>

      <div className="header-right">
        <div className="user-info">
          <div className="user-avatar">
            <img src="https://i.pravatar.cc/40" alt="User avatar" />
          </div>

          <div className="user-details">
            <h4>John Doe</h4>
            <p>johndoe@gmail.com</p>
            <div className="time-info">
              <p>{formattedTime}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
