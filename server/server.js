const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');
const profileRoutes = require('./routes/profileRoutes');
const PORT = process.env.PORT || 3000;

connectDB();

const app = express();
app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 0));
app.set('trust proxy', 1);
app.use(cors({origin: process.env.CLIENT_URL || false}));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use((req, res, next) => {
    req.body ??= {};
    next();
});


app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/profile', profileRoutes);

app.use((err, req, res, next) => {
    // The body parsers mark the client's mistakes with a 4xx status
    if(err.status >= 400 && err.status < 500) {
        const message = err.type === 'entity.parse.failed' ? "Request body is not valid JSON" : "Invalid request";
        return res.status(err.status).json({message});
    }
    console.error(err.stack);
    res.status(500).json({message: "Internal Server Error"});
})

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})