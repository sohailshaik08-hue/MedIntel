const User = require('../models/User');
const Appointment = require('../models/Appointment');
const DoctorProfile = require('../models/DoctorProfile');
const Settings = require('../models/Settings');

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
    try {
        const totalPatients = await User.countDocuments({ role: 'patient' });
        const totalDoctors = await User.countDocuments({ role: 'doctor' });
        const totalAppointments = await Appointment.countDocuments();

        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const todayAppointments = await Appointment.countDocuments({
            date: { $gte: startOfDay }
        });

        // Calculate Revenue (Sum of consultation fees of completed appointments)
        const completedAppointments = await Appointment.find({ status: 'completed' });
        const totalRevenue = completedAppointments.reduce((acc, curr) => acc + (curr.consultationFee || 0), 0);

        const pendingDoctors = await User.countDocuments({ role: 'doctor', isApproved: false }); // Assuming isApproved field exists or we check profile status

        res.json({
            patients: totalPatients,
            doctors: totalDoctors,
            appointments: totalAppointments,
            todayAppointments,
            revenue: totalRevenue,
            pendingDoctors
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Analytics Data
// @route   GET /api/admin/analytics
// @access  Private/Admin
const getAnalytics = async (req, res) => {
    try {
        // Simple monthly appointment count logic (mocked for now or aggregation if time permits)
        // Real implementation would use aggregation pipeline
        const monthlyAppointments = [65, 59, 80, 81, 56, 55, 40]; // Placeholder for Jan-July
        const revenueTrend = [1200, 1900, 3000, 5000, 2000, 3000, 4500]; // Placeholder

        res.json({
            monthlyAppointments,
            revenueTrend
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get All Users (Patients & Doctors)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete User
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            await user.deleteOne();
            // Also cleanup profile if doctor
            if (user.role === 'doctor') {
                await DoctorProfile.deleteOne({ userId: user._id });
            }
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get All Appointments
// @route   GET /api/admin/appointments
// @access  Private/Admin
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({})
            .populate('patientId', 'name email')
            .populate('doctorId', 'name email')
            .sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update Appointment Status (Cancel/Reschedule)
// @route   PUT /api/admin/appointments/:id
// @access  Private/Admin
const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (appointment) {
            appointment.status = req.body.status || appointment.status;
            appointment.date = req.body.date || appointment.date;
            appointment.time = req.body.time || appointment.time;

            const updated = await appointment.save();
            res.json(updated);
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Hospital Settings
// @route   GET /api/admin/settings
// @access  Private/Admin
const getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update Hospital Settings
// @route   PUT /api/admin/settings
// @access  Private/Admin
const updateSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = new Settings();
        }

        settings.hospitalName = req.body.hospitalName || settings.hospitalName;
        settings.hospitalLogo = req.body.hospitalLogo || settings.hospitalLogo;
        settings.workingHours = req.body.workingHours || settings.workingHours;
        settings.emergencyContact = req.body.emergencyContact || settings.emergencyContact;
        settings.commissionPercentage = req.body.commissionPercentage || settings.commissionPercentage;

        const updatedSettings = await settings.save();
        res.json(updatedSettings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAdminStats,
    getAnalytics,
    getAllUsers,
    deleteUser,
    getAllAppointments,
    updateAppointment,
    getSettings,
    updateSettings
};
