const express = require('express');
const router = express.Router();
const {
    getAdminStats,
    getAnalytics,
    getAllUsers,
    deleteUser,
    getAllAppointments,
    updateAppointment,
    getSettings,
    updateSettings
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect);
router.use(admin);

router.get('/stats', getAdminStats);
router.get('/analytics', getAnalytics);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/appointments', getAllAppointments);
router.put('/appointments/:id', updateAppointment);
router.get('/settings', getSettings);
router.put('/settings', updateSettings);

module.exports = router;
