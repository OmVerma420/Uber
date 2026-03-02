import express from 'express';
import {body} from 'express-validator';
import { registerUser } from '../controllers/user.controller.js';
import { loginUser } from '../controllers/user.controller.js';
import { authUser } from '../middlewares/auth.middleware.js';
import { getUserProfile } from '../controllers/user.controller.js';
import { logoutUser } from '../controllers/user.controller.js';

export const router = express.Router();

router.post('/register', [
    body('fullname.firstname').isLength({min: 2}).withMessage('First name must be at least 2 characters long'),
    body('fullname.lastname').isLength({min: 2}).withMessage('Last name must be at least 2 characters long'),
    body('email').isEmail().withMessage('Please provide a valid email address'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long')
], registerUser)


router.post('/login',[
    body('email').isEmail().withMessage('Please provide a valid email address'),
    body('password').isLength({min: 6}).withMessage('Password must be at least 6 characters long')
], loginUser)

router.get('/profile', authUser, getUserProfile)

router.get('/logout', authUser, logoutUser)