const { HotelModel } = require('../models');

class HotelService {
  async createHotel(name, location, defaultPrice, photos) {
    const hotel = await HotelModel.create({
      name,
      location: { type: 'Point', coordinates: location },
      photos,
      defaultPrice
    });
    return hotel;
  }

  async hotelExists(hotelId) {
    const hotel = await HotelModel.findById(hotelId);
    return hotel !== null;
  }

  async getHotelsByLocation(latitude, longitude, search = '', page, limit) {
    const match = {};
    if (search) {
      match.name = { $regex: search, $options: 'i' };
    }

    const [hotels, count] = await Promise.all([
      HotelModel.aggregate([
        {
          $geoNear: {
            near: { type: 'Point', coordinates: [Number(longitude), Number(latitude)] },
            spherical: true,
            distanceField: 'distance',
            distanceMultiplier: 0.001 // To get distance in Kms
          }
        },
        { $match: match },
        { $sort: { distance: 1 } },
        { $skip: (page - 1) * limit },
        { $limit: limit }
      ]),
      HotelModel.aggregate([
        {
          $geoNear: {
            near: { type: 'Point', coordinates: [Number(longitude), Number(latitude)] },
            spherical: true,
            distanceField: 'distance',
            distanceMultiplier: 0.001 // To get distance in Kms
          }
        },
        { $match: match },
        { $count: 'total' }
      ])
    ]);
    return { hotels, totalCount: count[0]?.total || 0 };
  }
}

const hotelService = new HotelService();

module.exports = { hotelService };