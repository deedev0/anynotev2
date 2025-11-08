const db = require('../../models');
const AuthenticationError = require('../../exceptions/AuthenticationError');
const NotFoundError = require('../../exceptions/NotFoundError');

class TokenService {
  async addRefreshToken(token) {
    await db.Authentication.create({ token });
  }

  async verifyRefreshToken(token) {
    const result = await db.Authentication.findOne({ where: { token } });
    if (!result) throw new AuthenticationError('Refresh token is not valid');
  }

  async deleteRefreshToken(token) {
    const deletedRows = await db.Authentication.destroy({ where: { token } });
    if (deletedRows === 0) throw new NotFoundError('Refresh token not found');
  }
}

module.exports = TokenService;
