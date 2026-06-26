const Delivery =
  require("../models/Delivery");

exports.createDelivery =
  async (req, res) => {
    try {
      const delivery =
        await Delivery.create({
          ...req.body,
          customer: req.user._id
        });

      res.status(201).json(delivery);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

exports.getDeliveries =
  async (req, res) => {
    try {
      const deliveries =
        await Delivery.find()
          .populate("customer")
          .populate("driver");

      res.json(deliveries);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

exports.updateDelivery =
  async (req, res) => {
    try {
      const delivery =
        await Delivery.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        );

      res.json(delivery);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

exports.deleteDelivery =
  async (req, res) => {
    try {
      await Delivery.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message: "Deleted"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };