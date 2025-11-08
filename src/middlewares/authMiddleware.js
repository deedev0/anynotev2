const AuthenticationError = require('../exceptions/AuthenticationError');
const TokenManager = require('../utils/tokenManager');

const authMiddleware = async (request, response, next) => {
  const authHeader = request.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) throw new AuthenticationError('Token is not found');

  const user = TokenManager.verifyAccessToken(token);
  request.user = user;
  next();
}

module.exports = authMiddleware;
