const mongoose = require('mongoose');
const Analytics = require('./models/Analytics');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/admin-dashboard');

const seed = async () => {
  // Create admin user
  const hashed = await bcrypt.hash('admin123', 10);
  await User.create({ name: 'Admin', email: 'admin@example.com', password: hashed, role: 'admin' });

  // Add some analytics
  await Analytics.create([
    { activeUsers: 100, signUps: 10, sales: 500 },
    { activeUsers: 120, signUps: 15, sales: 600 },
    { activeUsers: 150, signUps: 20, sales: 700 }
  ]);

  console.log('Seeded');
  process.exit();
};

seed();