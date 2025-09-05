export const conf = {
  jwtSecret: process.env.JWT_SECRET,
  mongoURI: process.env.MONGO_URI, // Keep for potential data migration reference
  databaseUrl: process.env.DATABASE_URL,
  dbHost: process.env.DB_HOST,
  dbPort: process.env.DB_PORT,
  dbUser: process.env.DB_USER,
  dbPass: process.env.DB_PASS,
  dbName: process.env.DB_NAME,
  smtpUser: process.env.SMTP_USER, // SMTP Email (e.g., Gmail)
  smtpPass: process.env.SMTP_PASS, // SMTP Password
};
