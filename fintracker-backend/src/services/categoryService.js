const prisma = require("../config/prisma");

const createCategory = async (data) => {
  return await prisma.category.create({ data });
};

const getCategoriesByUser = async (userId) => {
  return await prisma.category.findMany({
    where: {
      OR: [{ userId: userId }, { userId: null }],
    },
  });
};

const updateCategory = async (id, userId, data) => {
  // Sadece kullanıcının KENDİ oluşturduğu kategoriyi değiştirmesine izin ver (Genel kategoriler engellenir)
  const existing = await prisma.category.findFirst({ where: { id, userId } });
  if (!existing)
    throw new Error(
      "Bu kategori bulunamadı veya sistemsel bir kategoriyi değiştiremezsiniz.",
    );

  return await prisma.category.update({
    where: { id },
    data,
  });
};

const deleteCategory = async (id, userId) => {
  const existing = await prisma.category.findFirst({ where: { id, userId } });
  if (!existing)
    throw new Error(
      "Bu kategori bulunamadı veya sistemsel bir kategoriyi silemezsiniz.",
    );

  return await prisma.category.delete({ where: { id } });
};

module.exports = {
  createCategory,
  getCategoriesByUser,
  updateCategory,
  deleteCategory,
};
