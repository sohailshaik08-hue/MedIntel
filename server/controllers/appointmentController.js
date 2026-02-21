const Appointment = require('../models/Appointment');

const DoctorProfile = require('../models/DoctorProfile');

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Private (Patient)
const createAppointment = async (req, res) => {
    const { doctorId, date, time, symptoms } = req.body;

    try {
        // Fetch doctor profile to get consultation fee
        const doctorProfile = await DoctorProfile.findOne({ userId: doctorId });
        const fee = doctorProfile ? doctorProfile.consultationFee : 0;

        const appointment = new Appointment({
            patientId: req.user._id,
            doctorId,
            date,
            time,
            symptoms,
            consultationFee: fee
        });

        const createdAppointment = await appointment.save();
        res.status(201).json(createdAppointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all appointments for a user
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
    try {
        let appointments;
        if (req.user.role === 'patient') {
            appointments = await Appointment.find({ patientId: req.user._id }).populate('doctorId', 'name email');
        } else if (req.user.role === 'doctor') {
            appointments = await Appointment.find({ doctorId: req.user._id }).populate('patientId', 'name email');
        } else {
            appointments = await Appointment.find({}).populate('patientId', 'name').populate('doctorId', 'name');
        }
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private (Doctor/Admin)
const updateAppointmentStatus = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (appointment) {
            appointment.status = req.body.status || appointment.status;
            appointment.prescription = req.body.prescription || appointment.prescription;

            const updatedAppointment = await appointment.save();
            res.json(updatedAppointment);
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createAppointment, getAppointments, updateAppointmentStatus };
