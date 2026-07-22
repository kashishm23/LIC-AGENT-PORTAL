const Payment = require("../models/Payment");

// ======================================
// Add Payment
// ======================================

const addPayment = async (req, res) => {
  try {
    const payment = await Payment.create(req.body);

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// Get Payments of One Policy
// ======================================

const getPaymentsByPolicy = async (req, res) => {
  try {
    const payments = await Payment.find({
      policy: req.params.policyId,
    })
      .populate(
        "policy",
        "policyHolderName policyNumber plan"
      )
      .sort({
        paymentDate: -1,
      });

    res.json(payments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// Delete Payment
// ======================================

const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({
        message: "Payment not found",
      });
    }

    await payment.deleteOne();

    res.json({
      message: "Payment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addPayment,
  getPaymentsByPolicy,
  deletePayment,
};