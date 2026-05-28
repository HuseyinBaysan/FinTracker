require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");

// 1. Standart ve güvenli bir PostgreSQL bağlantı havuzu oluşturuyoruz
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// 2. Bu havuzu Prisma'nın anlayacağı bir adaptöre çeviriyoruz
const adapter = new PrismaPg(pool);

// 3. PrismaClient'ı bu adaptör ile başlatıyoruz (Prisma 7 zorunluluğu)
const prisma = new PrismaClient({ adapter });

module.exports = prisma;
