const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: { type: [Number], required: true },
  },
  photos: [String],
  defaultPrice: { type: Number, required: true },
});

hotelSchema.index({ location: '2dsphere' });

hotelSchema.virtual('specialPrices', {
  ref: 'SpecialPrice',
  localField: '_id',
  foreignField: 'hotelId',
  justOne: false,
});

hotelSchema.set('toJSON', { virtuals: true });

const HotelModel = mongoose.model('hotel', hotelSchema);

module.exports = { HotelModel };
