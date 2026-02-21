const mongoose = require('mongoose');

const doctorProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    specialization: { type: String, required: true },
    experience: { type: Number, required: true },
    consultationFee: { type: Number, required: true },
    hospitalName: { type: String, required: true },
    availabilitySlots: [{
        day: String,
        startTime: String,
        endTime: String
    }]
});

module.exports = mongoose.model('DoctorProfile', doctorProfileSchema);
