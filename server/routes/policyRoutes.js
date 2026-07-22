const express = require("express");

const router = express.Router();

const {
    createPolicy,
    getPolicies,
    getPolicyById,
    updatePolicy,
    deletePolicy,
    getDashboardStats
} = require("../controllers/policyController");

// CREATE
router.post("/", createPolicy);

// READ ALL
router.get("/", getPolicies);

// DASHBOARD STATS
router.get("/dashboard/stats", getDashboardStats);

// READ ONE
router.get("/:id", getPolicyById);

// UPDATE
router.put("/:id", updatePolicy);

// DELETE
router.delete("/:id", deletePolicy);

module.exports = router;