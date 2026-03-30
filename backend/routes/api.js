const express = require('express');
const router = express.Router();
const multer = require('multer');
const Booking = require('../models/Booking');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');

// Set up Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail', // Standard configuration for Gmail
  auth: {
    user: process.env.EMAIL_USER || 'your_admin_email@gmail.com', // Replace via .env
    pass: process.env.EMAIL_PASS || 'your_app_password' // Replace via .env
  }
});

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer setup for prescription uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});
const upload = multer({ storage: storage });

// POST /api/bookings - Create a new booking
router.post('/bookings', async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    const savedBooking = await newBooking.save();

    // Send Admin Notification Email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER || 'system@medicurepharma.com',
        to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER || 'admin@medicurepharma.com',
        subject: `NEW BOOKING ALERT: ${savedBooking.service} for ${savedBooking.name}`,
        html: `
          <h2>New Booking Received!</h2>
          <p><strong>Service:</strong> ${savedBooking.service}</p>
          <p><strong>Patient Name:</strong> ${savedBooking.name}</p>
          <p><strong>Phone:</strong> ${savedBooking.phone}</p>
          <p><strong>Date & Time:</strong> ${savedBooking.date} at ${savedBooking.time}</p>
          <p><strong>Address:</strong> ${savedBooking.address}</p>
        `
      });
      console.log("Admin email sent via Nodemailer for Booking ID", savedBooking._id);
    } catch(err) {
      console.warn("Nodemailer failed (Did you set up .env EMAIL_USER and EMAIL_PASS?):", err.message);
    }

    res.status(201).json({ success: true, data: savedBooking });
  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/uploads - Upload a prescription file
router.post('/uploads', upload.single('prescription'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const filePath = `/uploads/${req.file.filename}`;
    
    // Send Admin Notification Email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER || 'system@medicurepharma.com',
        to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER || 'admin@medicurepharma.com',
        subject: `NEW PRESCRIPTION UPLOADED`,
        html: `
          <h2>New Prescription File Uploaded!</h2>
          <p>A user just uploaded a prescription via the Quick Upload feature.</p>
          <p><strong>File Name:</strong> ${req.file.originalname}</p>
          <p><strong>Access the file on server at:</strong> ${filePath}</p>
        `
      });
      console.log("Admin email sent via Nodemailer for new prescription upload.");
    } catch(err) {
      console.warn("Nodemailer failed for prescription email:", err.message);
    }

    res.status(200).json({ 
      success: true, 
      message: 'File uploaded successfully!', 
      filePath: filePath 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
