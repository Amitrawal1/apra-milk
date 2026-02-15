const mongoose = require("mongoose");

const dailyDeliverySchema = new mongoose.Schema(
  {
    subscription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subscription",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    fixedQuantity: {
      type: Number,
      required: true,
    },

    extraQuantity: {
      type: Number,
      default: 0,
    },

    delivered: {
      type: Boolean,
      default: false,
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("DailyDelivery", dailyDeliverySchema);
