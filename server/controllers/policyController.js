const Policy = require("../models/Policy");

// ===============================
// Create Policy
// ===============================
const createPolicy = async (req, res) => {
  try {
    const policy = await Policy.create(req.body);
    res.status(201).json(policy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// Get All Policies
// ===============================
const getPolicies = async (req, res) => {
  try {
    const policies = await Policy.find().sort({ createdAt: -1 });
    res.json(policies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// Get Single Policy
// ===============================
const getPolicyById = async (req, res) => {
  try {
    const policy = await Policy.findById(req.params.id);

    if (!policy) {
      return res.status(404).json({
        message: "Policy not found",
      });
    }

    res.json(policy);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// Update Policy
// ===============================
const updatePolicy = async (req, res) => {
  try {
    const updatedPolicy = await Policy.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(updatedPolicy);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// Delete Policy
// ===============================
const deletePolicy = async (req, res) => {
  try {
    await Policy.findByIdAndDelete(req.params.id);

    res.json({
      message: "Policy deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===============================
// Dashboard Statistics
// ===============================
const getDashboardStats = async (req, res) => {
  try {
    const policies = await Policy.find();

    const totalPolicies = policies.length;

    const totalSumAssured = policies.reduce(
      (sum, policy) => sum + Number(policy.basicSumAssured),
      0
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let dueToday = 0;
    let upcoming = 0;

    policies.forEach((policy) => {
      const dueDate = new Date(policy.premiumDueDate);
      dueDate.setHours(0, 0, 0, 0);

      const diff =
        (dueDate - today) / (1000 * 60 * 60 * 24);

      if (diff === 0) dueToday++;

      if (diff > 0 && diff <= 7) upcoming++;
    });

    res.json({
      totalPolicies,
      totalSumAssured,
      dueToday,
      upcoming,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createPolicy,
  getPolicies,
  getPolicyById,
  updatePolicy,
  deletePolicy,
  getDashboardStats,
};