import { body, param, query } from 'express-validator';

export const ValidationRules = {
  userRegistration: [
    body('email').isEmail().withMessage('Email is invalid'),
    body('password').isLength({ min: Constants.PASSWORD_MIN_LENGTH }).withMessage(`Password must be at least ${Constants.PASSWORD_MIN_LENGTH} characters`)
  ],
  projectCreation: [
    body('name').not().isEmpty().withMessage('Project name is required'),
  ]
};