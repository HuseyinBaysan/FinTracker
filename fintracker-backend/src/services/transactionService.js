const prisma = require("../config/prisma");

const createTransaction = async (data) => {
  return await prisma.$transaction(async (tx) => {
    // 1. Prisma'nın beklediği güvenli veri objesini hazırlıyoruz
    const transactionData = {
      title: data.title,
      amount: parseFloat(data.amount),
      type: data.type,
      user: {
        connect: { id: data.userId },
      },
    };

    // 2. Eğer frontend'den bir kategori ID'si gelirse onu da objeye bağla
    if (data.categoryId) {
      transactionData.category = {
        connect: { id: data.categoryId },
      };
    }

    // 3. İşlemi (Harcama/Gelir) oluştur
    const newTransaction = await tx.transaction.create({
      data: transactionData,
    });

    // 4. Kullanıcının mevcut bakiyesini bul
    const user = await tx.user.findUnique({ where: { id: data.userId } });

    // 5. Bakiyeyi yeni işleme göre hesapla
    const amount = parseFloat(data.amount);
    const newBalance =
      data.type === "INCOME" ? user.balance + amount : user.balance - amount;

    // 6. Kullanıcının bakiyesini güncelle
    await tx.user.update({
      where: { id: data.userId },
      data: { balance: newBalance },
    });

    return newTransaction;
  });
};

const getTransactionsByUser = async (userId, startDate, endDate) => {
  const whereClause = { userId };
  
  if (startDate && endDate) {
    whereClause.date = {
      gte: new Date(startDate),
      lte: new Date(endDate),
    };
  }

  return await prisma.transaction.findMany({
    where: whereClause,
    include: { category: true },
    orderBy: { date: "desc" },
  });
};

const updateTransaction = async (id, userId, data) => {
  return await prisma.$transaction(async (tx) => {
    // 1. Eski işlemi bul
    const oldTransaction = await tx.transaction.findFirst({
      where: { id, userId },
    });
    if (!oldTransaction) throw new Error("İşlem bulunamadı.");

    // 2. İşlemi güncelle
    const updatedTransaction = await tx.transaction.update({
      where: { id },
      data,
    });

    // 3. Kullanıcının bakiyesini düzelt (Eski işlemi geri al, yenisini uygula)
    const user = await tx.user.findUnique({ where: { id: userId } });
    let currentBalance = user.balance;

    // Eski işlemi geri al
    currentBalance =
      oldTransaction.type === "INCOME"
        ? currentBalance - parseFloat(oldTransaction.amount)
        : currentBalance + parseFloat(oldTransaction.amount);

    // Yeni işlemi uygula
    currentBalance =
      updatedTransaction.type === "INCOME"
        ? currentBalance + parseFloat(updatedTransaction.amount)
        : currentBalance - parseFloat(updatedTransaction.amount);

    // 4. Bakiyeyi kaydet
    await tx.user.update({
      where: { id: userId },
      data: { balance: currentBalance },
    });

    return updatedTransaction;
  });
};

const deleteTransaction = async (id, userId) => {
  return await prisma.$transaction(async (tx) => {
    // 1. Silinecek işlemi bul
    const transaction = await tx.transaction.findFirst({
      where: { id, userId },
    });
    if (!transaction) throw new Error("İşlem bulunamadı.");

    // 2. İşlemi sil
    await tx.transaction.delete({ where: { id } });

    // 3. Kullanıcının bakiyesini geri ver
    const user = await tx.user.findUnique({ where: { id: userId } });
    const amount = parseFloat(transaction.amount);
    const newBalance =
      transaction.type === "INCOME"
        ? user.balance - amount // Gelir silindiyse bakiyeden düş
        : user.balance + amount; // Gider silindiyse bakiyeye geri ekle

    await tx.user.update({
      where: { id: userId },
      data: { balance: newBalance },
    });

    return transaction;
  });
};

module.exports = {
  createTransaction,
  getTransactionsByUser,
  updateTransaction,
  deleteTransaction,
};
