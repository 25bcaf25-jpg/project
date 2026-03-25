const mongoose = require('mongoose');

// connect to mongodb
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.log('Database connection error:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
