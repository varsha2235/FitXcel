/*
  Usage: node scripts/checkUser.js [email]
  Defaults to selina@gmail.com
*/
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const email = process.argv[2] || 'selina@gmail.com';

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/fitxcel';

async function main() {
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    const user = await User.findOne({ email }).lean();
    if (!user) {
      console.log(JSON.stringify({ found: false, email }, null, 2));
    } else {
      // Do not print sensitive fields
      const safe = {
        found: true,
        id: user._id,
        name: user.name,
        email: user.email,
        verified: user.verified || false,
        createdAt: user.createdAt,
        streak: user.streak
      };
      console.log(JSON.stringify(safe, null, 2));
    }
  } catch (err) {
    console.error('Error checking user:', err && err.stack ? err.stack : err);
    process.exitCode = 2;
  } finally {
    await mongoose.disconnect();
  }
}

main();
