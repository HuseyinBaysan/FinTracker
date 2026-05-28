const express = require("express");
const categoryController = require("../controllers/categoryController");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, categoryController.addCategory);
router.get("/", protect, categoryController.getCategories);
router.put("/:id", protect, categoryController.updateCategory);
router.delete("/:id", protect, categoryController.deleteCategory);

module.exports = router;
