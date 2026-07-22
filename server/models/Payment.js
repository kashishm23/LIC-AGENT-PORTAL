const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    policy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Policy",
      required: true,
    },

    paymentDate: {
      type: Date,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    premiumType: {
      type: String,
      enum: ["Monthly", "Quarterly", "Half-Yearly", "Yearly"],
      required: true,
    },

    paymentMode: {
      type: String,
      enum: ["Cash", "UPI", "Cheque", "Online"],
      required: true,
    },

    receiptNumber: {
      type: String,
      default: "",
    },

    remarks: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Payment", paymentSchema);