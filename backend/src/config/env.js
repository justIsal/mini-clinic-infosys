import dotenv from "dotenv"

dotenv.config()

export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL,
  corsOrigin: process.env.CORS_ORIGIN || "*",
  isProduction: process.env.NODE_ENV === "production",
}

// Validasi variabel penting
if (!env.databaseUrl) {
  console.warn(
    "[env] DATABASE_URL belum di-set. Salin .env.example ke .env lalu isi kredensial MySQL.",
  )
}
