const categoryService = require("../services/categoryService");

const addCategory = async (req, res, next) => {
  try {
    const { name, type } = req.body;

    // 1. Gelen veriyi kontrol et (Validasyon)
    if (!name || !type) {
      return res.status(400).json({
        status: "error",
        message: "Kategori adı ve türü (Gider/Gelir) zorunludur.",
      });
    }

    // 2. Veriyi servise gönder
    const categoryData = { name, type, userId: req.user.userId };
    const category = await categoryService.createCategory(categoryData);

    res.status(201).json({ status: "success", data: category });
  } catch (error) {
    next(error);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const categories = await categoryService.getCategoriesByUser(userId);
    res.status(200).json({ status: "success", data: categories });
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    const updated = await categoryService.updateCategory(id, userId, req.body);
    res.status(200).json({ status: "success", data: updated });
  } catch (error) {
    res.status(403).json({ status: "error", message: error.message });
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    await categoryService.deleteCategory(id, userId);
    res
      .status(200)
      .json({ status: "success", message: "Kategori başarıyla silindi." });
  } catch (error) {
    res.status(403).json({ status: "error", message: error.message });
  }
};

module.exports = { addCategory, getCategories, updateCategory, deleteCategory };
