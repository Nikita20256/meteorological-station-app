const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const userPool = new Pool({
      user: username,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: password,
      port: process.env.DB_PORT,
    });
    const result = await userPool.query('SELECT current_user as role');
    const forecastResult = await userPool.query('SELECT * FROM "Прогноз" LIMIT 10');
    const stationResult = await userPool.query('SELECT "Название_станции" FROM "Метеостанция" LIMIT 10');
    userPool.end();
    res.json({
      success: true,
      user: { username, role: result.rows[0].role },
      forecast: forecastResult.rows,
      stations: stationResult.rows
    });
  } catch (err) {
    res.status(401).json({ success: false, message: 'Неверный логин или пароль' });
  }
});

app.get('/api/forecast', async (req, res) => {
  const { username, password } = req.query;
  try {
    const userPool = new Pool({
      user: username, host: process.env.DB_HOST,
      database: process.env.DB_NAME, password: password, port: process.env.DB_PORT
    });
    const result = await userPool.query('SELECT * FROM "Прогноз"');
    userPool.end();
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(401).json({ success: false, message: 'Ошибка доступа' });
  }
});

app.get('/api/stations', async (req, res) => {
  const { username, password } = req.query;
  try {
    const userPool = new Pool({
      user: username, host: process.env.DB_HOST,
      database: process.env.DB_NAME, password: password, port: process.env.DB_PORT
    });
    const result = await userPool.query('SELECT "Название_станции" FROM "Метеостанция"');
    userPool.end();
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(401).json({ success: false, message: 'Ошибка доступа' });
  }
});

pool.query('SELECT NOW()')
  .then(() => console.log('Подключение к БД успешно'))
  .catch(err => console.error('Ошибка подключения к БД:', err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on port ' + PORT));
