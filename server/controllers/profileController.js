const FIELDS = ['fullName', 'role', 'skills', 'about', 'portfolio'];

exports.getProfile = (req, res) => {
    res.status(200).json({ profile: req.user.profile ?? null });
};

exports.saveProfile = async (req, res, next) => {
    // Mongoose would quietly turn numbers into strings, so check types first
    if(FIELDS.some((field) => req.body[field] !== undefined && typeof req.body[field] !== 'string')) {
        return res.status(400).json({ message: "Profile fields must be text" });
    }

    req.user.profile = Object.fromEntries(FIELDS.map((field) => [field, req.body[field]]));

    try {
        await req.user.save();
        res.status(200).json({ profile: req.user.profile });
    } catch(error) {
        if(error.name !== 'ValidationError') {
            return next(error);
        }
        res.status(400).json({ message: Object.values(error.errors)[0].message });
    }
};