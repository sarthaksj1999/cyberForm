import dotenv from "dotenv";
import mysql from "mysql2/promise";
dotenv.config();

async function createDatabase() {
  // Parse DATABASE_URL or use individual components
  const DATABASE_URL =
    process.env.DATABASE_URL ||
    `mysql://${process.env.DB_USER || "root"}:${process.env.DB_PASS || ""}@${
      process.env.DB_HOST || "localhost"
    }:${process.env.DB_PORT || 3306}`;

  const DB_NAME = process.env.DB_NAME || "cybersecurity_db";

  // Extract connection info without database name
  const url = new URL(DATABASE_URL);

  try {
    console.log("🔄 Connecting to MySQL server...");

    const connection = await mysql.createConnection({
      host: url.hostname,
      port: url.port || 3306,
      user: url.username,
      password: url.password,
    });

    console.log("✅ Connected to MySQL server");

    // Create database if it doesn't exist
    await connection.execute(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    console.log(`✅ Database '${DB_NAME}' created or already exists`);

    await connection.end();
    console.log("🎉 Database setup completed!");
  } catch (error) {
    console.error("❌ Database creation failed:", error.message);
    console.log("\n💡 Make sure:");
    console.log("   - MySQL server is running");
    console.log("   - Credentials in .env file are correct");
    console.log("   - User has permission to create databases");
    process.exit(1);
  }
}

createDatabase();
