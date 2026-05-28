const transactionService = require("../services/transactionService");

const addTransaction = async (req, res, next) => {
  try {
    // Güvenlik: userId'yi frontend'den beklemiyoruz, Token'dan zorunlu basıyoruz!
    const transactionData = { ...req.body, userId: req.user.userId };
    const transaction =
      await transactionService.createTransaction(transactionData);
    res.status(201).json({ status: "success", data: transaction });
  } catch (error) {
    next(error);
  }
};

const getTransactions = async (req, res, next) => {
  try {
    const userId = req.user.userId; // Token'dan gelen kesin bilgi
    const { startDate, endDate } = req.query;
    const transactions = await transactionService.getTransactionsByUser(
      userId,
      startDate,
      endDate
    );
    res.status(200).json({ status: "success", data: transactions });
  } catch (error) {
    next(error);
  }
};

const updateTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    const updated = await transactionService.updateTransaction(
      id,
      userId,
      req.body,
    );
    res.status(200).json({ status: "success", data: updated });
  } catch (error) {
    res.status(403).json({ status: "error", message: error.message });
  }
};

const deleteTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    await transactionService.deleteTransaction(id, userId);
    res
      .status(200)
      .json({ status: "success", message: "Harcama başarıyla silindi." });
  } catch (error) {
    res.status(403).json({ status: "error", message: error.message });
  }
};

module.exports = {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
};
