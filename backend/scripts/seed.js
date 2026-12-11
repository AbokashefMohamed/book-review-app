// Add a demo user and one review to a local MongoDB
// Usage: npm run seed (needs DATABASE_URL in .env)
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Review = require('../models/Review');

(async () => {
  await mongoose.connect(process.env.DATABASE_URL);
  await User.deleteMany({ email: 'demo@example.com' });
  const user = await User.create({
    username: 'demo',
    email: 'demo@example.com',
    password: await bcrypt.hash('Demo1234!', 10),
  });
  await Review.create({
    bookId: 'zyTCAlFPjgYC', // Google Books volume id
    userId: user._id,
    reviewText: 'A demo review created by the seed script.',
    rating: 5,
  });
  console.log('Seeded: demo@example.com / Demo1234!');
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
