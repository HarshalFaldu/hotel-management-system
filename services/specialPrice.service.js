const { SpecialPriceModel } = require('../models');
const mongoose = require("mongoose")

class SpecialPriceService {

  async createSpecialPrice(hotelId, startDate, endDate, price) {
    const specialPrice = await SpecialPriceModel.create({
      hotelId: new mongoose.Types.ObjectId(hotelId),
      startDate,
      endDate,
      specialPrice: price
    });
    return specialPrice;
  }

  async checkIfSpecialPriceExists(hotelId, startDate, endDate) {
    const existingSpecialPrice = await SpecialPriceModel.findOne({
      hotelId: new mongoose.Types.ObjectId(hotelId),
      startDate: { $gte: startDate, $lte: endDate },
      endDate: { $gte: startDate }
    });
    return existingSpecialPrice;
  }
}

const specialPriceService = new SpecialPriceService();

module.exports = { specialPriceService };