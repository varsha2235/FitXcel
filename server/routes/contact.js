const express = require('express');
const { submitContactMessage, getContactMessages, updateContactMessageStatus } = require('../controllers/contactController');
const auth = require('../middleware/auth');

const router = express.Router();

// Optional auth middleware to track user if logged in
const optionalAuth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (token) {
    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      req.user.userId = decoded.userId;
    } catch (error) {
      // Silently ignore token errors for optional auth
    }
  }
  next();
};

// Submit contact message (public, but tracks authenticated users)
router.post('/', optionalAuth, submitContactMessage);

// Get all contact messages (admin only)
router.get('/', auth, getContactMessages);

// Update contact message status (admin only)
router.patch('/:id', auth, updateContactMessageStatus);

module.exports = router;
