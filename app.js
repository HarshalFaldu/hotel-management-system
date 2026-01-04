const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '.env') });

const express = require('express');
const http = require('http');
const { errorHandler } = require('./middleware');
const dbConnection = require('./database/connection');
const adminRoutes = require('./routes/admin.route');
const hotelRoutes = require('./routes/hotels.route');
const specialPriceRoutes = require('./routes/specialPrices.route')

class App {
  constructor() {
    this.app = express();
    this.port = this.normalizePort(process.env.PORT || '3000');
    this.server = http.createServer(this.app);
    this.app.use(express.urlencoded({ extended: true }));

    this.cors = require( 'cors' )
    this.corsOptions = {
      origin: '*',
      optionsSuccessStatus: 200
    }

    this.initDatabase();
    this.initMiddleware();
    this.initRoutes();
    this.initErrorHandler();
    this.start();
  }

  initDatabase() {
    dbConnection.connect();
  }

  initMiddleware() {
    this.app.use(express.json());
  }

  initRoutes() {
    this.app.use('/admin', adminRoutes);
    this.app.use('/hotel', hotelRoutes);
    this.app.use('/special-prices', specialPriceRoutes);
  }

  initErrorHandler() {
    this.app.use(errorHandler);
  }

  normalizePort(val) {
    const port = parseInt(val, 10);
    if (isNaN(port)) return val;
    if (port >= 0) return port;
    return false;
  }

  start() {
    this.app.set('port', this.port);
    this.server.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
    this.server.on('error', this.onError.bind(this));
  }

  onError(error) {
    if (error.syscall !== 'listen') throw error;
    const bind = typeof this.port === 'string' ? 'Pipe ' + this.port : 'Port ' + this.port;
    switch (error.code) {
      case 'EACCES':
        console.error(bind + ' requires elevated privileges');
        process.exit(1);
        break;
      case 'EADDRINUSE':
        console.error(bind + ' is already in use');
        process.exit(1);
        break;
      default:
        throw error;
    }
  }
}

const appInstance = new App();
module.exports = appInstance.app;