const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { Admin } = require('../models');
require('dotenv').config();

const adminData = {
  email: 'admin@example.com',
  password: 'admin123'
};

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Check if admin already exists
    const existing = await Admin.findOne({ email: adminData.email });
    if (existing) {
      console.log('Admin already exists');
      process.exit(0);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminData.password, 10);

    // Create admin
    await Admin.create({
      email: adminData.email,
      password: hashedPassword
    });

    console.log('Admin seeded!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seedAdmin();