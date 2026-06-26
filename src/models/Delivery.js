const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema(
  {
    packageName: {
      type: String,
      required: true
    },

    pickupAddress: {
      type: String,
      required: true
    },

    deliveryAddress: {
      type: String,
      required: true
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Picked Up",
        "In Transit",
        "Delivered",
        "Cancelled"
      ],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Delivery",
  deliverySchema
);