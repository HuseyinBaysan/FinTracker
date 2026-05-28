const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs"); // bcrypt yerine bcryptjs kullanıyoruz
const jwt = require("jsonwebtoken");

const createUser = async (data) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new Error(
      "Bu e-posta adresi zaten kullanılıyor. Lütfen giriş yapın.",
    );
  }
  // 1. Şifreyi güvenli bir şekilde hashle (10 tur salt ile)
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(data.password, saltRounds);

  // 2. Veritabanına hashlenmiş şifreyle kaydet
  const newUser = await prisma.user.create({
    data: {
      email: data.email,
      passwordHash: hashedPassword,
      name: data.name,
    },
  });

  // 3. Güvenlik gereği geri dönen objeden şifreyi gizle
  const { passwordHash, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

const loginUser = async (email, password) => {
  // 1. Kullanıcıyı e-posta adresiyle bul
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Kullanıcı bulunamadı.");
  }

  // 2. Veritabanındaki hashli şifre ile girilen şifreyi karşılaştır
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error("Hatalı şifre girdiniz.");
  }

  // 3. Şifre doğruysa JWT (Token) üret
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN },
  );

  // 4. Şifreyi gizleyerek kullanıcı bilgilerini ve token'ı dön
  const { passwordHash, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token };
};

const getAllUsers = async () => {
  // Tüm kullanıcıları getirirken şifre alanını asla çekmiyoruz (Veri sızıntısını önlemek için)
  return await prisma.user.findMany({
    select: { id: true, email: true, name: true, createdAt: true },
  });
};

const getUserById = async (userId) => {
  return await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      balance: true,
      createdAt: true,
    },
  });
};

const updateUserBalance = async (userId, newBalance) => {
  return await prisma.user.update({
    where: { id: userId },
    data: { balance: newBalance },
    select: { id: true, email: true, name: true, balance: true },
  });
};

module.exports = {
  createUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUserBalance,
};
