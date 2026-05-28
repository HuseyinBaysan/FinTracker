const userService = require("../services/userService");

const registerUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json({ status: "success", data: user });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ status: "error", message: "E-posta ve şifre zorunludur." });
    }

    const result = await userService.loginUser(email, password);
    res.status(200).json({ status: "success", data: result });
  } catch (error) {
    res.status(401).json({ status: "error", message: error.message });
  }
};

const getMe = async (req, res, next) => {
  try {
    const userId = req.user.userId; // Token'dan gelir
    const user = await userService.getUserById(userId);
    res.status(200).json({ status: "success", data: user });
  } catch (error) {
    next(error);
  }
};

const updateBalance = async (req, res, next) => {
  try {
    const userId = req.user.userId; // Token'dan gelir
    const { balance } = req.body;

    if (balance === undefined) {
      return res
        .status(400)
        .json({ status: "error", message: "Bakiye değeri zorunludur." });
    }

    const updatedUser = await userService.updateUserBalance(
      userId,
      parseFloat(balance),
    );
    res.status(200).json({ status: "success", data: updatedUser });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json({ status: "success", data: users });
  } catch (error) {
    next(error);
  }
};

module.exports = { registerUser, login, getMe, updateBalance, getUsers };
