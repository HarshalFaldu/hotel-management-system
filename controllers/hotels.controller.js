const { hotelService, specialPriceService } = require('../services');

class HotelsController {
  async createHotel(req, res) {
    const { name, location, defaultPrice } = req.body;
    try {
      if (req.files && req.files.length > 0) {
        const photoUrls = req.files.map(file => file.path);
        const hotel = await hotelService.createHotel(name, location, defaultPrice, photoUrls);
        res.status(201).send({ data: hotel });
      } else {
        res.status(400).send({ message: 'No photos uploaded!' });
      }
    } catch (err) {
      res.status(500).send({ message: 'Error creating hotel', error: err.message });
    }
  }

  async collectHotels(req, res) {
    const { latitude, longitude, startDate, endDate, search, page = 1, limit = 10 } = req.validatedPayload;
    try {
      const { hotels, totalCount } = await hotelService.getHotelsByLocation(latitude, longitude, search, Number(page), Number(limit));

      const start = new Date(startDate);
      const end = new Date(endDate);
      const bookingDates = [];
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        bookingDates.push(new Date(d));
      }

      const hotelsWithTotalPrice = await Promise.all(
        hotels.map(async (hotel) => {
          const specialPricesForTheDate = await specialPriceService.checkIfSpecialPriceExists(hotel._id, start, end);

          let totalPrice = 0;
          bookingDates.forEach(date => {
            if (specialPricesForTheDate) {
              const special = date >= new Date(specialPricesForTheDate.startDate) && date <= new Date(specialPricesForTheDate.endDate)
              if (special) {
                totalPrice += specialPricesForTheDate.specialPrice;
              } else {
                totalPrice += hotel.defaultPrice;
              }
            }
          });

          return {
            ...hotel,
            totalPrice,
            specialPrice: specialPricesForTheDate?.specialPrice || 0
          };
        })
      );

      res.status(200).send({
        data: hotelsWithTotalPrice.map((hotel) => ({
          id: hotel._id,
          name: hotel.name,
          location: hotel.location,
          defaultPrice: hotel.defaultPrice,
          specialPrice: hotel.specialPrice,
          totalPrice: hotel.totalPrice,
          distance: Number(hotel.distance.toFixed(2)) || 0,
        })),
        total: totalCount,
        page: Number(page),
        limit: Number(limit)
      });
    } catch (err) {
      res.status(500).send({ message: 'Error collecting hotels', error: err.message });
    }
  }
}

const hotelsController = new HotelsController();
module.exports = {
  createHotel: hotelsController.createHotel.bind(hotelsController),
  collectHotels: hotelsController.collectHotels.bind(hotelsController),
};