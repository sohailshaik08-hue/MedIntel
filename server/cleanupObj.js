const mongoose = require('mongoose');
const User = require('./models/User');
const DoctorProfile = require('./models/DoctorProfile');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const clearDoctors = async () => {
    try {
        // Delete the specific dummy users we added
        await User.deleteMany({ email: { $in: ['sarah@medicare.com', 'house@medicare.com', 'emily@medicare.com'] } });

        // Clean up orphaned profiles (optional but good practice)
        const users = await User.find({ role: 'doctor' }).select('_id');
        const userIds = users.map(u => u._id);
        await DoctorProfile.deleteMany({ userId: { $nin: userIds } });

        console.log('Dummy Doctors Removed!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

clearDoctors();
