const { AdminModel } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AdminService {
  async authenticate(email, password) {
    const admin = await AdminModel.findOne({ email });
    if (!admin) {
      throw new Error('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return { token };
  }
}

const adminService = new AdminService();

module.exports = { adminService };