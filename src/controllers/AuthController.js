const AuthenticationsValidator = require('../validators/authentications');
const UserService = require('../services/postgres/UserService');
const TokenManager = require('../utils/tokenManager');
const TokenService = require('../services/postgres/TokenService');

const userService = new UserService();
const tokenService = new TokenService();

const login = async (request, response) => {
  AuthenticationsValidator.validatePostAuthenticationPayload(request.body);
  const { username, password } = request.body;

  const userId = await userService.verifyUserCredential(username, password);
  
  const payload = { id: userId, username };
  
  const accessToken = TokenManager.generateAccessToken(payload);
  const refreshToken = TokenManager.generateRefreshToken(payload);

  await tokenService.addRefreshToken(refreshToken);

  return response.send({
    status: 'success',
    data: { accessToken, refreshToken },
  });
}

const reLogin = async (request, response) => {
  AuthenticationsValidator.validatePutAuthenticationPayload(request.body);
  const { refreshToken } = request.body;

  await tokenService.verifyRefreshToken(refreshToken);

  const decoded = TokenManager.verifyRefreshToken(refreshToken);
  const newAccessToken = TokenManager.generateAccessToken({
    id: decoded.id,
    username: decoded.username,
  });

  return response.send({
    status: 'success',
    data: { accessToken: newAccessToken },
  });
}

const logout = async (request, response) => {
  AuthenticationsValidator.validateDeleteAuthenticationPayload(request.body);

  const { refreshToken } = request.body;

  await tokenService.verifyRefreshToken(refreshToken);

  await tokenService.deleteRefreshToken(refreshToken);

  return response.send({
    status: 'success',
    message: 'Refresh token deleted',
  });
}

module.exports = { login, reLogin, logout };
