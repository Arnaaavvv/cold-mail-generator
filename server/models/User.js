const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const text = (label, maxlength, required = false) => ({
    type: String,
    trim: true,
    maxlength: [maxlength, `${label} cannot exceed ${maxlength} characters`],
    required: [required, `${label} is required`]
});

const profileSchema = new mongoose.Schema({
    fullName: text('Name', 80, true),
    role: text('Current role', 100, true),
    skills: text('Skills', 500, true),
    about: text('Background', 1000),
    portfolio: text('Portfolio link', 200)
}, { _id: false });

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    }, 

    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false
    },

    username: {
        type: String,
        required: true,
    },

    isVerified: {
        type: Boolean,
        default: false,
        select: false
    },

    otp: {
        type: String,
        select: false
    },

    otpExpiry: {
        type: Date
    },

    otpAttempts: {
        type: Number,
        default: 0,
        select: false
    },

    profile: profileSchema
});

userSchema.pre('save', async function(next) {
    if(!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
})

userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
}

const User = mongoose.model('User', userSchema);
module.exports = User;