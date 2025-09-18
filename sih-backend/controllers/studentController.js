const Student = require('../models/Students');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/emailService');
const Notification = require('../models/Notification');

// @desc    Register a new student
// @route   POST /api/students/register
// @access  Public
const registerStudent = async (req, res) => {
    const { name, email, password, enrollmentNumber, branch } = req.body;
    if (!name || !email || !password || !enrollmentNumber || !branch) {
        return res.status(400).json({ message: 'Please enter all fields' });
    }
    try {
        const studentExists = await Student.findOne({ $or: [{ email }, { enrollmentNumber }] });
        if (studentExists) {
            return res.status(400).json({ message: 'Student with this email or enrollment number already exists' });
        }
        const student = await Student.create({ name, email, password, enrollmentNumber, branch });
        if (student) {
            res.status(201).json({ _id: student._id, name: student.name, email: student.email });
        } else {
            res.status(400).json({ message: 'Invalid student data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Auth student & get token
// @route   POST /api/students/login
// @access  Public
const loginStudent = async (req, res) => {
    const { email, password } = req.body;
    try {
        const student = await Student.findOne({ email });
        if (student && (await student.matchPassword(password))) {
            const token = jwt.sign(
                { id: student._id, role: student.role },
                process.env.JWT_SECRET,
                { expiresIn: '30d' }
            );
            res.status(200).json({ _id: student._id, name: student.name, email: student.email, token });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get student profile
// @route   GET /api/students/profile
// @access  Private
const getStudentProfile = async (req, res) => {
    try {
        const student = req.student;
        if (student) {
            res.status(200).json({
                _id: student._id,
                name: student.name,
                email: student.email,
                enrollmentNumber: student.enrollmentNumber,
                branch: student.branch,
                role: student.role,
            });
        } else {
            res.status(404).json({ message: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update student profile
// @route   PUT /api/students/profile
// @access  Private
const updateStudentProfile = async (req, res) => {
    try {
        const student = await Student.findById(req.student._id);
        if (student) {
            student.name = req.body.name || student.name;
            student.branch = req.body.branch || student.branch;
            const updatedStudent = await student.save();
            res.status(200).json({
                _id: updatedStudent._id,
                name: updatedStudent.name,
                email: updatedStudent.email,
                enrollmentNumber: updatedStudent.enrollmentNumber,
                branch: updatedStudent.branch,
                role: updatedStudent.role,
            });
        } else {
            res.status(404).json({ message: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get a simulated list of high-risk students
// @route   GET /api/students/high-risk
// @access  Private/Admin
const getHighRiskStudents = async (req, res) => {
  try {
    const highRiskStudents = await Student.find({ role: 'student' }).limit(5);
    res.status(200).json(highRiskStudents);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Send a support email to a high-risk student
// @route   POST /api/students/:id/send-risk-alert
// @access  Private/Admin
const sendRiskAlert = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(44).json({ message: 'Student not found' });
    }

    // --- Naya, behtar message template ---
    const messageForStudent = "Our student success system has identified some potential challenges in your recent academic patterns. This is a supportive alert to let you know we are here to help. Please check your email for more details and resources.";

    const emailSubject = `A message regarding your academic progress`;
    const emailHtml = `<h3>Hi ${student.name.split(' ')[0]},</h3><p>${messageForStudent.replace("Please check your email for more details and resources.", "")}</p><p>We encourage you to check your full records on the dashboard and utilize the resources in the E-Library. Remember, you can always book a confidential session with a college counselor.</p><p>We believe in you!</p><br/><p>Sincerely,</p><p>The Student Success Hub Team</p>`;

    // Step 1: Email Bhejo (yeh pehle se tha)
    await sendEmail({
      email: student.email,
      subject: emailSubject,
      html: emailHtml,
    });

    // --- Step 2: In-App Notification Banao (Yeh Naya Hai) ---
    await Notification.create({
      user: student._id,
      message: messageForStudent,
      link: '/dashboard/profile' // User ko click karke profile page par bhej sakte hain
    });

    res.status(200).json({ message: `Support alert sent successfully to ${student.name}` });

  } catch (error) {
    console.error('Email/Notification sending error:', error);
    res.status(500).json({ message: 'Failed to send alert' });
  }
};

// Export all functions
module.exports = {
    registerStudent,
    loginStudent,
    getStudentProfile,
    updateStudentProfile,
    getHighRiskStudents,
    sendRiskAlert
};