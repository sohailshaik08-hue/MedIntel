const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const DoctorProfile = require('./models/DoctorProfile');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const seedDoctors = async () => {
    try {
        // Check if doctors already exist
        const doctorCount = await User.countDocuments({ role: 'doctor' });
        if (doctorCount > 0) {
            console.log('Doctors already exist. Skipping seed.');
            process.exit();
        }

        const doctors = [
            {
                name: 'Dr. Sarah Wilson',
                email: 'sarah@medicare.com',
                password: 'password123',
                role: 'doctor',
                phone: '123-456-7890',
                specialization: 'Cardiologist',
                hospitalName: 'Apollo Heart Institute',
                experience: 12,
                consultationFee: 100
            },
            {
                name: 'Dr. James House',
                email: 'house@medicare.com',
                password: 'password123',
                role: 'doctor',
                phone: '987-654-3210',
                specialization: 'Diagnostician',
                hospitalName: 'Princeton Plainsboro',
                experience: 20,
                consultationFee: 500
            },
            {
                name: 'Dr. Emily Chen',
                email: 'emily@medicare.com',
                password: 'password123',
                role: 'doctor',
                phone: '555-123-4567',
                specialization: 'Dermatologist',
                hospitalName: 'Skin Care Clinic',
                experience: 8,
                consultationFee: 80
            }
        ];

        for (const doc of doctors) {
            const user = await User.create({
                name: doc.name,
                email: doc.email,
                password: doc.password,
                role: doc.role,
                phone: doc.phone
            });

            await DoctorProfile.create({
                userId: user._id,
                specialization: doc.specialization,
                experience: doc.experience,
                consultationFee: doc.consultationFee,
                hospitalName: doc.hospitalName,
                availabilitySlots: []
            });
        }

        console.log('Dummy Doctors Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedDoctors();
