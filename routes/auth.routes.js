const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const auth = require("../middlewares/authMiddleware");

/* =========================
   🔐 AUTH ROUTES
========================= */

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/me", auth, authController.getProfile);

module.exports = router;
