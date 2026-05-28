const express = require("express");
const transactionController = require("../controllers/transactionController");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, transactionController.addTransaction);
router.get("/", protect, transactionController.getTransactions);
router.put("/:id", protect, transactionController.updateTransaction);
router.delete("/:id", protect, transactionController.deleteTransaction);

module.exports = router;
