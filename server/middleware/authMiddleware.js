const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authenticateUser = async(req,res,next) => {
    const [scheme, token] = (req.header('Authorization') ?? '').split(' ');
    if(scheme !== 'Bearer' || !token) {
        return res.status(401).json({message: "No token provided"});
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);

        if(!user) {
            return res.status(401).json({message: "Invalid token"});
        }

        req.user = user;
        next();

    } catch(error) {
        if(error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({message: "Invalid token"});
        }
        next(error);
    }
}

module.exports = authenticateUser;