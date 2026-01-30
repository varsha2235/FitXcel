const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const userController = require('../controllers/user');
const multer = require('multer');

// Setup multer for file uploads (in memory)
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Get user profile (protected)
router.get('/me', auth, userController.getProfile);

// Update user profile (protected)
router.put('/me', auth, userController.updateProfile);

// Upload avatar (protected)
router.post('/me/avatar', auth, upload.single('avatar'), userController.uploadAvatar);

// Toggle like on a video (protected)
router.post('/like', auth, userController.toggleLikeVideo);

// Get user's liked videos (protected)
router.get('/liked-videos', auth, userController.getLikedVideos);

// Get user stats (protected)
router.get('/stats', auth, userController.getUserStats);

module.exports = router;
