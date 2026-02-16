import React from "react";
import "./StatCard.css";

const StatCard = ({ color, icon, title, value }) => {
  return (
    <div className="stat-card" style={{ backgroundColor: `${color}15` }}>
      <div className="stat-card-top" style={{ borderTopColor: color }}>
        <div className="icon" style={{ backgroundColor: color }}>
          {icon}
        </div>

        <div className="text">
          <h4>{title}</h4>
          <p>{value}</p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
