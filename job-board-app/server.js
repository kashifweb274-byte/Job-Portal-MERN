const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors()); 
app.use(express.json()); 

// Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/job-board')
    .then(() => console.log('✅ Database Connected Successfully'))
    .catch(err => console.error('❌ Database connection error:', err));

// Routes
// Jobs ke liye routes
app.use('/api/jobs', require('./routes/jobroutes'));

// Auth (Login/Register) ke liye routes
app.use('/api/auth', require('./routes/authroutes'));

// Default Test Route
app.get('/', (req, res) => {
    res.send('Job Portal Backend is Live! 🚀');
});

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running perfectly on port ${PORT}`);
});