const express = require("express");

const router = express.Router();

const {
  addPayment,
  getPaymentsByPolicy,
  deletePayment,
} = require("../controllers/paymentController");

// Add Payment
router.post("/", addPayment);

// Get All Payments of a Policy
router.get("/policy/:policyId", getPaymentsByPolicy);

// Delete Payment
router.delete("/:id", deletePayment);

module.exports = router;