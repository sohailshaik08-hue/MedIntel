const DoctorProfile = require('../models/DoctorProfile');
const User = require('../models/User');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getAllDoctors = async (req, res) => {
    try {
        const doctors = await DoctorProfile.find().populate('userId', 'name email phone profileImage');
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get current doctor profile
// @route   GET /api/doctors/profile/me
// @access  Private (Doctor)
const getDoctorProfile = async (req, res) => {
    try {
        const profile = await DoctorProfile.findOne({ userId: req.user._id });
        if (profile) {
            res.json(profile);
        } else {
            res.status(404).json({ message: 'Profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update doctor profile
// @route   PUT /api/doctors/profile
// @access  Private (Doctor)
const updateDoctorProfile = async (req, res) => {
    try {
        const profile = await DoctorProfile.findOne({ userId: req.user._id });

        if (profile) {
            profile.specialization = req.body.specialization || profile.specialization;
            profile.experience = req.body.experience || profile.experience;
            profile.consultationFee = req.body.consultationFee || profile.consultationFee;
            profile.hospitalName = req.body.hospitalName || profile.hospitalName;
            profile.availabilitySlots = req.body.availabilitySlots || profile.availabilitySlots;

            const updatedProfile = await profile.save();
            res.json(updatedProfile);
        } else {
            res.status(404).json({ message: 'Profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get dashboard stats (Doctor)
// @route   GET /api/doctors/stats
// @access  Private (Doctor)
const getDoctorDashboardStats = async (req, res) => {
    try {
        const Appointment = require('../models/Appointment');

        const totalAppointments = await Appointment.countDocuments({ doctorId: req.user._id });
        const pendingRequests = await Appointment.countDocuments({ doctorId: req.user._id, status: 'pending' });

        // Count unique patients
        const uniquePatients = await Appointment.distinct('patientId', { doctorId: req.user._id });
        const totalPatients = uniquePatients.length;

        // Calculate earnings from completed appointments
        const completedAppointments = await Appointment.find({
            doctorId: req.user._id,
            status: { $in: ['completed', 'approved'] }
        });

        const earnings = completedAppointments.reduce((acc, apt) => acc + (apt.consultationFee || 0), 0);

        res.json({
            appointments: totalAppointments,
            patients: totalPatients,
            pending: pendingRequests,
            earnings: earnings
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAllDoctors, updateDoctorProfile, getDoctorProfile, getDoctorDashboardStats };
