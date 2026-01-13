import React from 'react';
import './ForecastFilters.css';

function ForecastFilters({ 
  activeFilter, 
  setActiveFilter, 
  phenomena 
}) {
  return (
    <div className="forecast-filters">
      <div className="filter-buttons">
        <button
          className={`filter-button ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          <span className="filter-icon">📋</span>
          Все
        </button>
        {phenomena.map((phenomenon, i) => (
          <button
            key={i}
            className={`filter-button ${activeFilter === phenomenon ? 'active' : ''}`}
            onClick={() => setActiveFilter(phenomenon)}
          >
            {phenomenon === 'Дождь' && '🌧️'}
            {phenomenon === 'Снег' && '❄️'}
            {phenomenon === 'Гроза' && '⚡'}
            {phenomenon === 'Ветер' && '💨'}
            {phenomenon === 'Жара' && '☀️'}
            {phenomenon}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ForecastFilters;
