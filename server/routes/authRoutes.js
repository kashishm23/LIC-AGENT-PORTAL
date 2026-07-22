const express = require("express");

const router = express.Router();


const {
    setupAdmin,
    loginAdmin,
    changePassword,
    changeEmail
} = require("../controllers/authController");


const authMiddleware = require("../middleware/authMiddleware");



// Create admin (only once)
router.post(
    "/setup",
    setupAdmin
);



// Login
router.post(
    "/login",
    loginAdmin
);



// Change Password
router.put(
    "/change-password",
    authMiddleware,
    changePassword
);
router.put(
  "/change-email",
  authMiddleware,
  changeEmail
);


module.exports = router;