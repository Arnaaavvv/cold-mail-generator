const express = require('express');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');
const PORT = process.env.PORT || 3000;

connectDB();

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({message: "Internal Server Error"});
})

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})