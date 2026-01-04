const { adminService } = require('../services');

class AdminController {
  async loginAdmin(req, res) {
    const { email, password } = req.validatedPayload;
    try {
      const { token } = await adminService.authenticate(email, password);
      res.status(200).send({ token });
    } catch (err) {
      res.status(401).send({ message: err.message });
    }
  }
}

const adminController = new AdminController();
module.exports = {
  loginAdmin: adminController.loginAdmin.bind(adminController),
};