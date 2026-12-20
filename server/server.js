// const dns = require('node:dns');

// dns.setServers([
//     '8.8.8.8',
//     '1.1.1.1'
// ]);

const express = require('express');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const PORT = process.env.PORT || 3000;

connectDB();

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})