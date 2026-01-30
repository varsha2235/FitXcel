const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

// Validate JWT_SECRET on startup
if (!process.env.JWT_SECRET) {
  console.error('❌ CRITICAL: JWT_SECRET is not set in environment variables');
  process.exit(1);
}

exports.signup = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.warn('❌ Signup validation failed:', errors.array().map(e => e.msg).join(', '));
    return res.status(400).json({ 
      success: false,
      message: errors.array()[0].msg || 'Validation failed',
      errors: errors.array() 
    });
  }

  const { name, email, password, confirmPassword } = req.body;

  // Validate confirm password
  if (password !== confirmPassword) {
    console.warn(`❌ Signup: passwords don't match for ${email}`);
    return res.status(400).json({ success: false, message: 'Passwords do not match' });
  }

  try {
    console.log(`📝 Signup attempt: ${email}`);
    
    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.warn(`❌ Signup: email already registered: ${email}`);
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);
    console.log(`✅ Password hashed for ${email}`);

    // Set role based on email
    const role = email === 'admin123@gmail.com' ? 'admin' : 'user';

    // Create new user
    const user = new User({
      name,
      email,
      passwordHash,
      role,
      streak: 1,
      lastLogin: new Date()
    });
    await user.save();

    console.log(`✅ User registered: ${email} (${role})`);

    // Generate JWT token
    const token = jwt.sign({ userId: user._id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({
      success: true,
      message: 'Signup successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role,
        streak: user.streak,
        assessmentTaken: user.assessmentTaken || false
      }
    });
  } catch (error) {
    console.error('❌ Signup error:', error.message, error.stack);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({ 
        success: false, 
        message: `${field} is already in use` 
      });
    }
    
    res.status(500).json({ success: false, message: 'Server error during signup' });
  }
};

exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.warn('❌ Login validation failed:', errors.array().map(e => e.msg).join(', '));
    return res.status(400).json({ 
      success: false,
      message: errors.array()[0].msg || 'Validation failed',
      errors: errors.array() 
    });
  }

  const { email, password } = req.body;

  try {
    console.log(`🔓 Login attempt: ${email}`);
    
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      console.warn(`❌ Login: user not found: ${email}`);
      return res.status(400).json({ success: false, message: 'Account not found' });
    }

    // Verify password
    let isMatch = false;
    try {
      isMatch = await bcrypt.compare(password, user.passwordHash);
    } catch (bcryptError) {
      console.error(`❌ Login: bcrypt error for ${email}:`, bcryptError.message);
      return res.status(500).json({ success: false, message: 'Error verifying password' });
    }
    
    if (!isMatch) {
      console.warn(`❌ Login: invalid password for ${email}`);
      return res.status(400).json({ success: false, message: 'Invalid password' });
    }

    console.log(`✅ Login: password verified for ${email}`);

    // Update streak on login (only for regular users)
    if (user.role !== 'admin') {
      const now = new Date();
      const lastLogin = user.lastLogin;
      if (lastLogin) {
        const diffTime = Math.abs(now - lastLogin);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          user.streak += 1;
        } else if (diffDays > 1) {
          user.streak = 1;
        }
      } else {
        user.streak = 1;
      }
      user.lastLogin = now;
      await user.save();
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    console.log(`✅ Login successful: ${email} (${user.role})`);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        streak: user.streak,
        assessmentTaken: user.assessmentTaken || false
      }
    });
  } catch (error) {
    console.error('❌ Login error:', error.message, error.stack);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Admin login - only allows admin123@gmail.com
exports.adminLogin = async (req, res) => {
  console.log('🔐 Admin login attempt:', req.body.email);
  
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false,
      message: errors.array()[0].msg || 'Validation failed',
      errors: errors.array() 
    });
  }

  const { email, password } = req.body;
  const adminEmail = 'admin123@gmail.com';
  const adminPassword = 'admin@123';

  try {
    // Check if email is authorized admin email
    if (email !== adminEmail) {
      console.log('❌ Unauthorized email attempt:', email);
      return res.status(403).json({ success: false, message: 'You are not authorized as admin.' });
    }

    console.log('✅ Email authorized, checking database...');
    // Find or create admin user
    let admin = await User.findOne({ email });

    if (!admin) {
      // Create admin account with predefined password
      console.log('📝 Creating new admin account...');
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      admin = new User({
        name: 'Admin',
        email,
        passwordHash,
        streak: 0,
        lastLogin: new Date(),
        role: 'admin'
      });
      await admin.save();
      console.log(`✅ Admin account created for ${email}`);
    }

    // Verify password matches the predefined admin password
    console.log('🔑 Verifying password for admin...');
    let isMatch = false;
    try {
      isMatch = await bcrypt.compare(password, admin.passwordHash);
    } catch (bcryptError) {
      console.error(`❌ Admin login: bcrypt error:`, bcryptError.message);
      return res.status(500).json({ success: false, message: 'Error verifying password' });
    }
    
    if (!isMatch) {
      console.log('❌ Invalid password');
      return res.status(401).json({ success: false, message: 'Invalid password' });
    }

    admin.lastLogin = new Date();
    await admin.save();
    console.log('✅ Admin logged in successfully');

    const token = jwt.sign({ userId: admin._id, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({
      success: true,
      message: 'Admin login successful',
      token,
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: 'admin'
      },
      redirectUrl: '/admin/dashboard'
    });
  } catch (error) {
    console.error('❌ Admin login error:', error.message, error.stack);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
