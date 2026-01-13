# Метеостанция - Прогноз погоды

Веб-приложение для просмотра прогнозов погоды с авторизацией пользователей PostgreSQL.

## Технологии

- **Frontend:** React.js
- **Backend:** Node.js + Express
- **База данных:** PostgreSQL

## Структура проекта

```
weather-app/
├── server/                 # Backend (Node.js + Express)
│   ├── package.json
│   ├── .env               # Настройки БД
│   └── index.js           # API сервер
├── client/                # Frontend (React)
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── ForecastCard.js
│       │   ├── ForecastCard.css
│       │   ├── ForecastFilters.js
│       │   ├── ForecastFilters.css
│       │   ├── StationCard.js
│       │   └── StationCard.css
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css
└── .gitignore
```

## Установка и запуск

### 1. Клонирование репозитория

```bash
git clone <url-репозитория>
cd weather-app
```

### 2. Запуск сервера

```bash
cd server
npm install
npm start
```

Сервер запустится на http://localhost:5000

### 3. Запуск клиента

```bash
cd client
npm install
npm start
```

Клиент запустится на http://localhost:3000

## Настройка базы данных

Отредактируйте файл `server/.env`:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=Метеорологическая_станция
DB_PASSWORD=ваш_пароль
DB_PORT=5432
PORT=5000
```

## Демо-аккаунты

| Пользователь | Пароль |
|--------------|--------|
| Смирнов Алексей Викторович | 111 |
| Козлова Анна Дмитриевна | 123 |
| Николаев Денис Сергеевич | 321 |

## Функционал

- Авторизация пользователей с ролями PostgreSQL
- Просмотр списка метеостанций
- Просмотр прогнозов погоды
- Фильтрация прогнозов по погодному явлению
- Адаптивный дизайн

## License

MIT