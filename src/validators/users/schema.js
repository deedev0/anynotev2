const Joi = require('joi');

const UserPayloadSchema = Joi.object({
  username: Joi.string().required().min(2),
  password: Joi.string().required().min(8),
  fullName: Joi.string().required().min(2),
});

module.exports = { UserPayloadSchema };
