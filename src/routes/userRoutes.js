const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, getUsers, } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { check, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router
  .route('/').post(
    [
      check('name', 'Name is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail(),
      check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    ],
    validate,
    registerUser
  ).get(protect, authorize('admin'), getUsers);

router.post('/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ], validate, loginUser
);

router.route('/profile').get(protect, getUserProfile);

module.exports = router;
