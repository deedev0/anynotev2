const db = require('../../models');
const bcrypt = require('bcrypt');
const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');
const { nanoid } = require('nanoid');
const AuthenticationError = require('../../exceptions/AuthenticationError');

class UserService {
  async createUser({ username, password, fullName }) {
    const existingUsername = await db.User.findOne({ where: { username } });
    if (existingUsername) throw new InvariantError('Username already used');

    const hashedPassword = await bcrypt.hash(password, 10);
    const id = `user-${nanoid(16)}`;

    const user = await db.User.create({
      id,
      username,
      password: hashedPassword,
      fullName,
    });

    return user;
  };

  async getAllUsers() {
    const users = await db.User.findAll();
    return users;
  }
  
  async getUserById(id) {
    const user = await db.User.findOne({ where: { id } });
    if (!user) throw new NotFoundError('User not found');
    return user;
  }

  async updateUserById({ id, username, password, fullName }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [affectedRows] = await db.User.update({
      username,
      fullName,
      password: hashedPassword
    },
    { where: { id }});

    if (affectedRows === 0) throw new NotFoundError('UserId not found');

    return id;
  }

  async deleteUserById(id) {
    const deletedRows = await db.User.destroy({ where: {id} });

    if (deletedRows === 0) throw new NotFoundError('UserId not found');

    return id;
  }

  async verifyUserCredential(username, password) {
    const user = await db.User.findOne({ where: { username } });
    if (!user) throw new AuthenticationError('Wrong credential');

    const match = await bcrypt.compare(password, user.password);

    if (!match) throw new AuthenticationError('Wrong credential');

    return user.id;
  }
}

module.exports = UserService;
