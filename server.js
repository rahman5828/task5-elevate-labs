const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/mydb';

// Middleware
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('Hello from Node.js in Kubernetes!');
});

// MongoDB connection test
mongoose.connect(MONGO_URL)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
