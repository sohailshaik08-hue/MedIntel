const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const checkUser = async () => {
    try {
        const users = await User.find({}, 'name email role');
        console.log('--- Registered Users ---');
        console.table(users.map(u => ({ id: u._id, name: u.name, email: u.email, role: u.role })));
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkUser();
