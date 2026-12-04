const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // One manager seed account for first-time usage (DO NOT display credentials in UI)
    const users = [
      {
        name: 'Manager Admin',
        email: 'manager@ems.com',
        password: 'manager123',
        role: 'manager',
        department: 'Management',
        phone: '9876543210',
        address: 'Head Office'
      },
      {
        name: 'Demo Employee',
        email: 'employee@ems.com',
        password: 'EmpDemo@Secure2026',
        role: 'employee',
        department: 'Human Resources',
        phone: '1234567890',
        address: 'Demo Office'
      }
    ];

    for (const u of users) {

      const existing = await User.findOne({ email: u.email });
      if (existing) {
        console.log('Skipped: ' + u.email + ' (exists)');
      } else {
        await User.create(u);
        console.log('Created: ' + u.email);
      }
    }

    console.log('Seed complete!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error: ' + error.message);
    process.exit(1);
  }
};

module.exports = seedData;
seedData();
