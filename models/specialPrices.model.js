const mongoose = require('mongoose');

const specialPriceSchema = new mongoose.Schema({
  hotelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  specialPrice: { type: Number, required: true },
});

const SpecialPriceModel = mongoose.model('specialPrices', specialPriceSchema);

module.exports = { SpecialPriceModel };