const mongoose = require('mongoose');

class DBConnection {
  constructor() {
    // this.connect();
  }

  connect() {
    mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => {
      console.error('Error connecting to MongoDB', err);
      process.exit(1);
    });
  }
}

module.exports = new DBConnection();
