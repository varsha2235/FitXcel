const ContactMessage = require('../models/ContactMessage');
const User = require('../models/User');

const submitContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const userId = req.user?.userId; // From auth middleware

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const contactMessage = new ContactMessage({
      name,
      email,
      subject,
      message
    });

    await contactMessage.save();

    // Increment user's contact message count if user is authenticated
    if (userId) {
      try {
        await User.findByIdAndUpdate(userId, { $inc: { contactMessages: 1 } });
      } catch (err) {
        console.error('Error updating user contact message count:', err);
        // Don't fail the response if this fails
      }
    }

    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const getContactMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const updateContactMessageStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status enum
    if (!['unread', 'read', 'resolved'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be unread, read, or resolved.' });
    }

    const message = await ContactMessage.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    res.json(message);
  } catch (error) {
    console.error('Error updating contact message:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  submitContactMessage,
  getContactMessages,
  updateContactMessageStatus
};
