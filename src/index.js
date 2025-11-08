require('dotenv').config();
const express = require('express');
const db = require('./models');
const routes = require('./routes');
const ClientError = require('./exceptions/ClientError');
const requestBody = require('./middlewares/requireBody');
const authMiddleware = require('./middlewares/authMiddleware');
const errorHandler = require('./middlewares/errorHandler');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

(async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Database connected successfully.');
  } catch (err) {
    console.error('Unable to connect to the database:', err);
  }
})();

app.use(express.json());

app.use(routes);

app.use(requestBody);

app.use((err, request, response, next) => {
  if (err instanceof ClientError || err.statusCode === 401) {
    return response.status(err.statusCode).json({
      status: 'fail',
      message: err.message,
    });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return response.status(400).json({
      status: 'fail',
      message: 'Invalid JSON format in request body',
    });
  }
  
  console.log(err);
  response.status(400).json({
    status: 'error',
    message: 'Something wrong',
  });
});

app.get('/api/test', authMiddleware, async (request, response) => {
  const user = request.user;
  return response.send({ message: 'Ready', user });
});

app.use(errorHandler);

if (process.env.NODE_ENV === 'development') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}


module.exports = app;
