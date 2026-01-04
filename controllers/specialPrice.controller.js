const { specialPriceService, hotelService } = require('../services');

class SpecialPriceController {
  async createSpecialPrice(req, res) {
    const { hotelId, startDate, endDate, specialPrice } = req.body;

    try {
      const hotelExists = await hotelService.hotelExists(hotelId);

      if (!hotelExists) {
        return res.status(404).send({ message: 'Hotel not found' });
      }

      const existingSpecialPrice = await specialPriceService.checkIfSpecialPriceExists(hotelId, startDate, endDate);

      if (existingSpecialPrice) {
        return res.status(409).send({ message: 'Special price already exists for this period' });
      }

      const createdSpecialPrice = await specialPriceService.createSpecialPrice(
        hotelId,
        startDate,
        endDate,
        specialPrice
      );

      res.status(201).send({ data: createdSpecialPrice });
    } catch (err) {
      console.error(err);
      res.status(500).send({ message: 'Error creating special price', error: err.message });
    }
  }
}

const specialPriceController = new SpecialPriceController();
module.exports = {
  createSpecialPrice: specialPriceController.createSpecialPrice.bind(specialPriceController),
};