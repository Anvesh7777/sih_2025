const jwt = require('jsonwebtoken');
const Attendance = require('../models/Attendance');
const Student = require('../models/Students');
const Lecture = require('../models/Lecture');

// @desc    Generate a token for QR code (valid for 10 mins)
// @route   POST /api/attendance/generate-qr
// @access  Private/Admin
const generateQrToken = async (req, res) => {
  const { subject, durationInMinutes = 10 } = req.body;
  if (!subject) {
    return res.status(400).json({ message: 'Subject is required' });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  try {
    const lecture = await Lecture.create({
      subject,
      date: today,
      createdBy: req.student._id,
    });

    const qrToken = jwt.sign({ subject, lectureId: lecture._id }, process.env.JWT_SECRET, {
      expiresIn: `${durationInMinutes}m`,
    });
    
    res.status(200).json({ qrToken });

  } catch (error) {
    console.error("Error in generateQrToken:", error);
    res.status(500).json({ message: 'Server Error creating lecture' });
  }
};

// @desc    Mark attendance by scanning QR
// @route   POST /api/attendance/mark
// @access  Private/Student
const markAttendance = async (req, res) => {
  const { qrToken } = req.body;
  if (!qrToken) return res.status(400).json({ message: 'QR Token is required' });

  try {
    const decoded = jwt.verify(qrToken, process.env.JWT_SECRET);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingAttendance = await Attendance.findOne({
      student: req.student._id,
      subject: decoded.subject,
      date: today,
    });

    if (existingAttendance) {
      return res.status(400).json({ message: 'Attendance already marked for this subject today.' });
    }

    await Attendance.create({
      student: req.student._id,
      subject: decoded.subject,
      date: today,
      status: 'Present',
    });
    res.status(201).json({ message: `Attendance marked successfully for ${decoded.subject}` });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired QR code.' });
  }
};

// @desc    Get my attendance records
// @route   GET /api/attendance/my-attendance
// @access  Private/Student
const getMyAttendance = async (req, res) => {
    try {
        const attendanceRecords = await Attendance.find({ student: req.student._id }).sort({ date: -1 });
        res.status(200).json(attendanceRecords);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Reconcile attendance for a specific LECTURE (Mark Absentees)
// @route   POST /api/attendance/reconcile
// @access  Private/Admin
const reconcileAttendance = async (req, res) => {
    const { lectureId } = req.body;
    if (!lectureId) {
        return res.status(400).json({ message: 'Lecture ID is required.' });
    }
    try {
        const lecture = await Lecture.findById(lectureId);
        if (!lecture) return res.status(404).json({ message: 'Lecture not found.' });
        
        const allStudents = await Student.find({ role: 'student' });
        let absentRecordsCreated = 0;

        for (const student of allStudents) {
            const attendanceRecord = await Attendance.findOne({
                student: student._id,
                subject: lecture.subject,
                date: lecture.date,
            });
            if (!attendanceRecord) {
                await Attendance.create({
                    student: student._id,
                    subject: lecture.subject,
                    date: lecture.date,
                    status: 'Absent',
                });
                absentRecordsCreated++;
            }
        }
        res.status(200).json({ message: `Reconciliation for ${lecture.subject} complete. ${absentRecordsCreated} absent records created.` });
    } catch (error) {
        res.status(500).json({ message: 'Server error during reconciliation' });
    }
};

// @desc    Get all attendance records for a date/subject
// @route   GET /api/attendance/all
// @access  Private/Admin
const getAllRecordsByDate = async (req, res) => {
    const { date, subject } = req.query;
    if (!date || !subject) {
        return res.status(400).json({ message: 'Date and subject are required.' });
    }
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);
    const nextDay = new Date(targetDate);
    nextDay.setDate(targetDate.getDate() + 1);
    try {
        const records = await Attendance.find({
            date: { $gte: targetDate, $lt: nextDay },
            subject: subject,
        }).sort({ createdAt: 'asc' }).populate('student', 'name enrollmentNumber');
        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all lectures for a specific date
// @route   GET /api/attendance/lectures
// @access  Private/Admin
const getLecturesByDate = async (req, res) => {
    const { date } = req.query;
    if (!date) return res.status(400).json({ message: 'Date is required.' });
    
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);
    const nextDay = new Date(targetDate);
    nextDay.setDate(targetDate.getDate() + 1);

    try {
        const lectures = await Lecture.find({ date: { $gte: targetDate, $lt: nextDay } }).sort({ createdAt: 'asc' });
        res.status(200).json(lectures);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { 
    generateQrToken, 
    markAttendance, 
    getMyAttendance, 
    reconcileAttendance, 
    getAllRecordsByDate,
    getLecturesByDate
};