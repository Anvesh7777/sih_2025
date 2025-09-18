const express = require('express');
const router = express.Router();
const { 
    generateQrToken, 
    markAttendance, 
    getMyAttendance, 
    reconcileAttendance, 
    getAllRecordsByDate, 
    getLecturesByDate // <-- Make sure this is included
} = require('../controllers/attendanceController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Admin Only Routes
router.route('/generate-qr').post(protect, isAdmin, generateQrToken);
router.route('/reconcile').post(protect, isAdmin, reconcileAttendance);
router.route('/all').get(protect, isAdmin, getAllRecordsByDate);
router.route('/lectures').get(protect, isAdmin, getLecturesByDate);

// Student Only Routes
router.route('/mark').post(protect, markAttendance);
router.route('/my-attendance').get(protect, getMyAttendance);

module.exports = router;