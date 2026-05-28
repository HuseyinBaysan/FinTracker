const express = require("express");
const userController = require("../controllers/userController");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", userController.registerUser);
router.post("/login", userController.login);

router.get("/me", protect, userController.getMe);
router.put("/balance", protect, userController.updateBalance);
router.get("/", protect, userController.getUsers);

module.exports = router;
