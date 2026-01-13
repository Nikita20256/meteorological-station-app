import React, { useState } from 'react';
import './App.css';
import StationCard from './components/StationCard';
import ForecastCard from './components/ForecastCard';
import ForecastFilters from './components/ForecastFilters';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      if (data.success) {
        setUserData(data);
        setIsLoggedIn(true);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Ошибка подключения к серверу');
    }
  };

  const handleLogout = () => {
    setUsername('');
    setPassword('');
    setIsLoggedIn(false);
    setUserData(null);
    setError('');
  };

  // Получаем уникальные погодные явления
  const getUniquePhenomena = () => {
    if (!userData?.forecast) return [];
    const phenomena = userData.forecast
      .map(f => f.погодное_явление)
      .filter(Boolean);
    return [...new Set(phenomena)];
  };

  // Фильтруем прогнозы
  const getFilteredForecasts = () => {
    if (!userData?.forecast) return [];
    if (activeFilter === 'all') return userData.forecast;
    return userData.forecast.filter(f => f.погодное_явление === activeFilter);
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h1>Метеостанция</h1>
          <p className="login-subtitle">Вход в систему</p>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Пользователь"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="login-input"
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
              required
            />
            <button type="submit" className="login-button">Войти</button>
          </form>
          {error && <p className="error-message">{error}</p>}
          <div className="demo-accounts">
            <p>Демо-аккаунты:</p>
            <small>Смирнов Алексей Викторович / 111</small><br/>
            <small>Козлова Анна Дмитриевна / 123</small><br/>
            <small>Николаев Денис Сергеевич / 321</small>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Метеостанция</h1>
        <div className="user-info">
          <span>{userData?.user?.username}</span>
          <span className="user-role">{userData?.user?.role}</span>
          <button onClick={handleLogout} className="logout-button">Выйти</button>
        </div>
      </header>
      
      <main className="app-main">
        <section className="data-section">
          <h2>Метеостанции</h2>
          <div className="stations-grid">
            {userData?.stations?.map((station, i) => (
              <StationCard key={i} station={station} />
            ))}
          </div>
        </section>

        <section className="data-section">
          <h2>Прогноз погоды</h2>
          
          <ForecastFilters
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            phenomena={getUniquePhenomena()}
          />
          
          <div className="forecast-grid">
            {getFilteredForecasts().map((forecast, i) => (
              <ForecastCard key={i} forecast={forecast} />
            ))}
          </div>
          
          {getFilteredForecasts().length === 0 && (
            <p className="no-results">Прогнозы не найдены</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
