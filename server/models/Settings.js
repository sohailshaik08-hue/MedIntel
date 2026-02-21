const mongoose = require('mongoose');

const settingsSchema = mongoose.Schema({
    hospitalName: { type: String, default: 'Medicare Hospital' },
    hospitalLogo: { type: String, default: '' },
    workingHours: { type: String, default: '09:00 AM - 06:00 PM' },
    consultationRules: { type: String, default: 'Please arrive 15 minutes before appointment.' },
    emergencyContact: { type: String, default: '+1 234 567 890' },
    commissionPercentage: { type: Number, default: 10 } // 10% defaults
}, { timestamps: true });

const Settings = mongoose.model('Settings', settingsSchema);

module.exports = Settings;
