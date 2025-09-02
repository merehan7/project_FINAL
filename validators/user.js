const Joi = require('joi');

const createUserSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  bio: Joi.string().allow('').optional(),
  role: Joi.string().valid('admin', 'user').optional()
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).optional(),
  bio: Joi.string().allow('').optional(),
  role: Joi.string().valid('admin', 'user').optional()
});

module.exports = { createUserSchema, updateUserSchema };
