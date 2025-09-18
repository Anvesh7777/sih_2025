const express = require('express');
const router = express.Router();

// Controller se saare functions import karo (naye wale bhi)
const { 
    registerStudent, 
    loginStudent, 
    getStudentProfile,
    updateStudentProfile,
    getHighRiskStudents,    // <-- Naya function
    sendRiskAlert           // <-- Naya function
} = require('../controllers/studentController');


// Middleware import karo (isAdmin bhi)
const { protect, isAdmin } = require('../middleware/authMiddleware');


// === Public Routes ===
// In routes ke liye login zaroori nahi hai
router.post('/register', registerStudent);
router.post('/login', loginStudent);


// === Admin-Only Routes (Notification Functionality) ===
// In routes ke liye user ka Admin hona zaroori hai
router.route('/high-risk').get(protect, isAdmin, getHighRiskStudents);
router.route('/:id/send-risk-alert').post(protect, isAdmin, sendRiskAlert);


// === General Protected Routes ===
// In routes ke liye login zaroori hai
router
  .route('/profile')
  .get(protect, getStudentProfile)      // Profile dekhne ke liye
  .put(protect, updateStudentProfile); // Profile update karne ke liye


module.exports = router;