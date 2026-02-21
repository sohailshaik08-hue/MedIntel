const express = require('express');
const router = express.Router();
const { getAllDoctors, updateDoctorProfile, getDoctorProfile, getDoctorDashboardStats } = require('../controllers/doctorController');
const { protect, doctor } = require('../middleware/authMiddleware');

router.get('/', getAllDoctors);
router.get('/profile/me', protect, doctor, getDoctorProfile);
router.get('/stats', protect, doctor, getDoctorDashboardStats);
router.put('/profile', protect, doctor, updateDoctorProfile);

module.exports = router;
