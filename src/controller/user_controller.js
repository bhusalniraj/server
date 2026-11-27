
import { errorhandling } from '../error/all_error.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto'
import { user_model } from '../model/user_model.js';

export const create_user = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            gender,
            email,
            password
        } = req.body;

        // 1. Check existing email
        const existingUser = await user_model.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                status: false,
                message: "Email already exists"
            });
        }

        // 2. Generate 6 digit OTP
        const otp = crypto.randomInt(100000, 1000000);

        console.log("Generated OTP:", otp);

        // 3. Set OTP expiry
        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

        // 4. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 5. Save user and OTP
        const response = await user_model.create({
            firstName,
            lastName,
            gender,
            email,
            password: hashedPassword,
            role: "user",

            verification: {
                user: {
                    otp: otp,
                    otpExpiry: otpExpiry,
                    otpATM: true,
                    isVerified: false
                }
            }
        });

        // 6. Check saved OTP
        console.log(
            "Saved OTP:",
            response.verification.user.otp
        );

        res.status(201).json({
            status: true,
            message: "User registered successfully",
            data: {
                id: response._id,
                email: response.email,
                isVerified: response.verification.user.isVerified
            },

            // Only for temporary local testing.
            devOtp: otp
        });

    } catch (err) {
        console.log(err);
        errorhandling(err, res);
    }
};



// VERIFY OTP
export const verify_otp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await user_model.findOne({ email });

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        if (user.verification.user.isVerified) {
            return res.status(400).json({
                status: false,
                message: "User already verified"
            });
        }

        // Check OTP
        if (user.verification.user.otp !== Number(otp)) {
            return res.status(400).json({
                status: false,
                message: "Invalid OTP"
            });
        }

        // Check OTP expiry
        if (
            !user.verification.user.otpExpiry ||
            user.verification.user.otpExpiry < new Date()
        ) {
            return res.status(400).json({
                status: false,
                message: "OTP expired. Please resend OTP"
            });
        }

        // Update verification
        user.verification.user.isVerified = true;
        user.verification.user.otp = null;
        user.verification.user.otpExpiry = null;

        await user.save();

        res.status(200).json({
            status: true,
            message: "OTP verified successfully"
        });

    } catch (err) {
        errorhandling(err, res);
    }
};


// RESEND OTP
export const resend_otp = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await user_model.findOne({ email });

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        if (user.verification.user.isVerified) {
            return res.status(400).json({
                status: false,
                message: "User already verified"
            });
        }

        const otp = crypto.randomInt(100000, 1000000);

        user.verification.user.otp = otp;
        user.verification.user.otpExpiry =
            new Date(Date.now() + 5 * 60 * 1000);

        await user.save();

        res.status(200).json({
            status: true,
            message: "New OTP generated successfully",
            ...(process.env.NODE_ENV === "development" && {
                devOtp: otp
            })
        });

    } catch (err) {
        errorhandling(err, res);
    }
};


// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await user_model.findOne({ email });

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User not found"
            });
        }

        if (!user.verification.user.isVerified) {
            return res.status(403).json({
                status: false,
                message: "Please verify your OTP first"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                status: false,
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            status: true,
            message: "Login successful",
            token
        });

    } catch (err) {
        errorhandling(err, res);
    }
};


// UPDATE PROFILE
export const update_profile = async (req, res) => {
    try {
        res.status(200).json({
            status: true,
            message: "Update profile endpoint"
        });

    } catch (err) {
        errorhandling(err, res);
    }
};
