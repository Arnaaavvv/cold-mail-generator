const User = require('../models/user');
const sendEmail = require('../utils/sendEmail.js');

exports.registerUser = async (req,res) => {
    try {
        const {username, email, password} = req.body;

        if(!username || !email || !password) {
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

        const otp = Math.floor(100000 + Math.random()*900000).toString();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); 

        const User = await User.create({username, email, password});
        res.status(201).json({message: "User registered successfully", user: User});

        //OTP 
        try  {
            await sendOTP({
                to: email,
                subject: "Your OTP code for verification",
                text: `Your OTP code is ${otp}. It will expire in 10 minutes.`
            })
        } catch(error) {
            console.log({message: "Error sending OTP", error: error.message});
        }
        
    } catch(error) {
        res.status(500).json({message: "Error registering user", error: error.message});
    }
}