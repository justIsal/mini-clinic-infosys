import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { env } from './env.js'; 

const connectionString = env.databaseUrl;

if (!connectionString) {
  throw new Error('DATABASE_URL tidak ditemukan. Salin .env.example ke .env dan isi DATABASE_URL.');
}

const globalForPrisma = globalThis;

const adapter = new PrismaMariaDb(connectionString);

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    log: !env.isProduction ? ['query', 'error', 'warn'] : ['error'],
  });

if (!env.isProduction) {
  globalForPrisma.prisma = prisma;
}

export default prisma;