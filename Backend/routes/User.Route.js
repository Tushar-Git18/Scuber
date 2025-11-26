const express = require('express');
const router = express.Router();
const {body} = require('express-validator');
const userController= require('../controllers/User.Controller');
const {registerUser, loginUser,getUserProfile, logoutUser} = userController;
const authMiddleware = require('../middleware/authMiddleware');
const {authUser} = authMiddleware;

router.post('/register', [
    body('fullname.firstname').isLength({ min: 3 }).withMessage('First name must be at least 3 characters long'),
    body('lastname').optional().isLength({ min: 3 }).withMessage('Last name must be at least 3 characters long'),
    body('email').isEmail().withMessage('Invalid email format').isLength({ min: 5 }).withMessage('Email must be at least 5 characters long'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
],registerUser);

router.post('/login', [
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
],
loginUser
)

router.get('/profile', authUser, getUserProfile)

router.get('/logout', authUser, logoutUser)

// Additional routes can be added here, such as password reset, email verification, etc.

module.exports = router;