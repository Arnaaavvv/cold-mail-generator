const User = require('../models/User');
const { randomInt } = require('crypto');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail.js');

const MAX_OTP_ATTEMPTS = 5;
const OTP_LIFETIME_MS = 10 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;

// Objects such as {"$ne": null} would otherwise reach MongoDB as query operators
const isText = (value) => typeof value === 'string' && value !== '';

const generateAuthToken = function(id) {
    const token = jwt.sign({ id }, process.env.JWT_SECRET, {expiresIn: '24h'});
    return token;
}

const createOtp = () => ({
    otp: randomInt(100000, 1000000).toString(),
    otpExpiry: new Date(Date.now() + OTP_LIFETIME_MS)
});

// Resolves to false instead of throwing, so callers can tell the user the mail didn't go out
const sendOtp = async (email, otp) => {
    try {
        await sendEmail({
            to: email,
            subject: "Your OTP code for verification",
            text: `Your OTP code is ${otp}. It will expire in 10 minutes.`
        });
        return true;
    } catch(error) {
        console.log({message: "Error sending OTP", error: error.message});
        return false;
    }
};

exports.registerUser = async (req,res,next) => {
    try {
        const {username, email, password} = req.body;

        if(![username, email, password].every(isText)) {
            return res.status(400).json({messagge: "Please provide all required fields"});
        }

        if(password.length < 6) {
            return res.status(400).json({messagge: "Password must be at least 6 characters"});
        }

        if(!/\S+@\S+\.\S+/.test(email)) {
            return res.status(400).json({messagge: "Please provide a valid email"});
        }

        const existingUser = await User.findOne({email});

        if(existingUser) {
            return res.status(400).json({messagge: "Email already exists"});
        }

        const {otp, otpExpiry} = createOtp();

        const newUser = await User.create({
            username, 
            email, 
            password,
            otp,
            otpExpiry
        });

        const emailSent = await sendOtp(newUser.email, otp);

        res.status(201).json({
            message: emailSent
                ? "User registered successfully"
                : "Account created, but the OTP email could not be sent. Please request a new one",
            emailSent,
            user: {
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch(error) {
        res.status(500).json({
            message: "Error registering user", 
            error: error.message
        });
    }
}

exports.resendOtp = async (req,res) => {
    try {
        const {email} = req.body;
        if(!isText(email)) {
            return res.status(400).json({message: "Please provide an email"});
        }

        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message: "User not found"});
        }
        if(user.isVerified) {
            return res.status(400).json({message: "User already verified"});
        }

        const {otp, otpExpiry} = createOtp();
        const issued = await User.updateOne(
            { _id: user._id, otpExpiry: { $not: { $gte: new Date(otpExpiry - RESEND_COOLDOWN_MS) } } },
            { otp, otpExpiry, otpAttempts: 0 }
        );
        if(!issued.modifiedCount) {
            return res.status(429).json({message: "Please wait a minute before requesting another OTP"});
        }

        if(!await sendOtp(user.email, otp)) {
            await User.updateOne({ _id: user._id }, { otpExpiry: new Date() });
            return res.status(502).json({message: "Could not send the OTP email. Please try again"});
        }
        return res.status(200).json({message: "A new OTP has been sent"});

    } catch(error) {
        return res.status(500).json({message: "Error resending OTP", error: error.message});
    }
}

exports.verifyOtp = async (req,res) => {
    try {
        const {email, otp} = req.body;
        if(![email, otp].every(isText)) {
            return res.status(400).json({message: "Please provide email and OTP"});
        }

        const user = await User.findOne({email}).select('+otp +otpExpiry');
        if(!user) {
            return res.status(400).json({message: "User not found"});
        }
        if(user.isVerified) {
            return res.status(400).json({message: "User already verified"});
        }
        // Check and count in one write, so parallel guesses can't slip past the cap
        const attempt = await User.updateOne(
            { _id: user._id, otpAttempts: { $not: { $gte: MAX_OTP_ATTEMPTS } } },
            { $inc: { otpAttempts: 1 } }
        );
        if(!attempt.modifiedCount) {
            return res.status(429).json({message: "Too many incorrect attempts. Please request a new OTP"});
        }
        if(user.otp !== otp) {
            return res.status(400).json({message: "Invalid OTP"});
        }
        if(user.otpExpiry < Date.now()) {
            return res.status(400).json({message: "OTP has expired"});
        }

        user.isVerified = true;
        await user.save();
        const token = generateAuthToken(user._id);
        return res.status(200).json({token, message: "User verified successfully"});

    } catch(error) {
        return res.status(500).json({
            message: "Error verifying OTP", 
            error: error.message
        });
    }
}

exports.login = async (req,res) => {
    try {
        const {email, password} = req.body;
        if(![email, password].every(isText)) {
            return res.status(400).json({message: "Please provide email and password"});
        }

        const user = await User.findOne({email}).select('+password +isVerified');

        if(!user) {
            return res.status(400).json({message: "User not found"});
        }

        if(!user.isVerified) {
            return res.status(400).json({message: "Please verify your email before logging in"});
        }

        const isMatch = await user.comparePassword(password);

        if(!isMatch) {
            return res.status(400).json({message: "Invalid email or password"});
        }

        const token = generateAuthToken(user._id);
        return res.status(200).json({token, message: "Login successful", user: {
            username: user.username,
            email: user.email
        }});
 
    } catch(error) {
        return res.status(500).json({message: "Error logging in", error: error.message});
    }
}