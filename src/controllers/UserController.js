const UserValidator = require('../validators/users');
const UserService = require('../services/postgres/UserService');

const userService = new UserService();

const create = async (request, response) => {
  UserValidator.validateUserPayload(request.body);
  const { username, password, fullName } = request.body;

  const user = await userService.createUser({ username, password, fullName });
  
  return response.status(201).send({
    status: 'success',
    message: 'New user added',
    data: {
      userId: user.id
    },
  });

}

const getAll = async (request, response) => {
  const users =  await userService.getAllUsers();
  return response.send({ 
    status: 'success',
    users,
   });
}

const getById = async (request, response) => {
  const user =  await userService.getUserById(request.params.id);
  return response.send({ 
    status: 'success',
    user,
   });
}

const updateById = async (request, response) => {
  UserValidator.validateUserPayload(request.body);
  const { username, fullName, password } = request.body;
  const { id } = request.user;

  const userId = await userService.updateUserById({ id, username, password, fullName });

  return response.send({ 
    status: 'success',
    data: {
      userId,
    },
  });
}

const deleteById = async (request, response) => {
  const userId = await userService.deleteUserById(request.user.id);
    return response.send({ 
      status: 'success',
      data: {
        userId,
      },
   });
}


module.exports = {getAll, create, getById, updateById, deleteById};
