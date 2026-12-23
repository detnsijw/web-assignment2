const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = 3000;

// Встроенный middleware для парсинга JSON
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Подключение модульных роутов
app.use('/api/profiles', profileRoutes);

// Обработка несуществующих маршрутов (404)
app.use(notFoundHandler);

// Централизованный обработчик ошибок (400/500)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});