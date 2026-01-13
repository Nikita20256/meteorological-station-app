import React from 'react';
import './StationCard.css';

function StationCard({ station }) {
  return (
    <div className="station-card">
      <div className="station-icon">🏭</div>
      <h3>{station.Название_станции || Object.values(station)[0]}</h3>
    </div>
  );
}

export default StationCard;
