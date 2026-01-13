import React from 'react';
import './ForecastCard.css';

function ForecastCard({ forecast }) {
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPhenomenonIcon = (phenomenon) => {
    const icons = {
      'Дождь': '🌧️',
      'Снег': '❄️',
      'Гроза': '⚡',
      'Ветер': '💨',
      'Жара': '☀️'
    };
    return icons[phenomenon] || '🌤️';
  };

  const getConfidenceColor = (confidence) => {
    const colors = {
      'Высокая': '#27ae60',
      'Средняя': '#f39c12',
      'Низкая': '#e74c3c'
    };
    return colors[confidence] || '#95a5a6';
  };

  return (
    <div className="forecast-card">
      <div className="forecast-header">
        <span className="forecast-icon">{getPhenomenonIcon(forecast.погодное_явление)}</span>
        <span className="forecast-phenomenon">{forecast.погодное_явление || '-'}</span>
      </div>
      
      <div className="forecast-details">
        <div className="forecast-detail">
          <span className="detail-label">Уверенность:</span>
          <span 
            className="detail-value confidence-badge"
            style={{ backgroundColor: getConfidenceColor(forecast.уверенность_прогноза) }}
          >
            {forecast.уверенность_прогноза || '-'}
          </span>
        </div>
        
        <div className="forecast-detail">
          <span className="detail-label">Температура:</span>
          <span className="detail-value temperature">
            {forecast.температура_среды ? forecast.температура_среды + '°C' : '-'}
          </span>
        </div>
        
        <div className="forecast-detail">
          <span className="detail-label">Дата:</span>
          <span className="detail-value">{formatDate(forecast.Дата_и_время_составления)}</span>
        </div>
      </div>
    </div>
  );
}

export default ForecastCard;
