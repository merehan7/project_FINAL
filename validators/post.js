const Joi = require('joi');

const createPostSchema = Joi.object({
  title: Joi.string().min(1).required(),
  content: Joi.string().min(1).required()
  // autherId comes from auth (req.user), not from body
});

const updatePostSchema = Joi.object({
  title: Joi.string().min(1).optional(),
  content: Joi.string().min(1).optional()
});

module.exports = { createPostSchema, updatePostSchema };
