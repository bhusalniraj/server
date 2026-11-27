
import express from 'express';

import {
    create_user,
    verify_otp,
    resend_otp,
    update_profile,
    login
} from '../controller/user_controller.js';

import {
    user_autheticate,
    user_authorzation
} from '../middleware/auth.js';

export const user_routes = express.Router();

// Register
user_routes.post('/create_user', create_user);

// Verify OTP
user_routes.post('/verify_otp', verify_otp);

// Resend OTP
user_routes.post('/resend_otp', resend_otp);

// Login
user_routes.post('/login', login);

// Update Profile
user_routes.put(
    '/update_profile',
    user_autheticate,
    user_authorzation,
    update_profile
);
