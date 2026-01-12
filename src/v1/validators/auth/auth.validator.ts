import { body } from "express-validator";

const phoneRegex = /^[0-9]{10}$/;

export const googleAuthValidation = [
    body('name')
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2 })
      .withMessage('Name must be at least 2 characters'),
  
    body('username')
      .notEmpty()
      .withMessage('Email or phone is required')
      .custom((value) => {
        const isEmail = /\S+@\S+\.\S+/.test(value);
        const isPhone = phoneRegex.test(value);
        if (!isEmail && !isPhone) {
          throw new Error('Username must be a valid email or phone number');
        }
        return true;
      }),
  
    body('photo_url')
      .optional()
      .isURL()
      .withMessage('photo_url must be a valid URL'),
  
    body('googleId')
      .notEmpty()
      .withMessage('Google ID is required')
      .isString()
      .withMessage('Google ID must be a string'),
  
  ];
  