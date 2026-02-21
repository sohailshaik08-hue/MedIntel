const express = require('express');
const router = express.Router();
const { analyzeSymptoms, predictPatientRisk, doctorAssistantChat } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/analyze', protect, analyzeSymptoms);
router.post('/risk', protect, predictPatientRisk);
router.post('/assistant', protect, doctorAssistantChat);

module.exports = router;
