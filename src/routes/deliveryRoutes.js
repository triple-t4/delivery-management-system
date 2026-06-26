const express = require("express");
const router = express.Router();

const auth =
  require("../middlewares/authmiddleware");

const role =
  require("../middlewares/roleMiddleware");

const {
  createDelivery,
  getDeliveries,
  updateDelivery,
  deleteDelivery
} = require(
  "../controllers/deliveryController"
);

router.post(
  "/",
  auth,
  createDelivery
);

router.get(
  "/",
  auth,
  getDeliveries
);

router.put(
  "/:id",
  auth,
  role("admin", "driver"),
  updateDelivery
);

router.delete(
  "/:id",
  auth,
  role("admin"),
  deleteDelivery
);

module.exports = router;