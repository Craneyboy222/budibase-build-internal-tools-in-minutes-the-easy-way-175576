import * as Joi from 'joi';

export const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required()
}).required();

export const projectSchema = Joi.object({
  name: Joi.string().min(1).required(),
  description: Joi.string().max(255)
}).required();