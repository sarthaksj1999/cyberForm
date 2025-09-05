import { Sequelize } from "sequelize";
import { createRequire } from "module";

// Ensure the mysql2 driver is explicitly required on the server so Next.js/webpack
// includes the module. Sequelize uses a dynamic require for dialect modules
// which can be missed by the bundler and causes "Please install mysql2 package manually".
if (typeof window === "undefined") {
  // Trigger bundlers to include the mysql2 driver. Using dynamic import
  // avoids lint rules about `require` while still making the module
  // available at runtime.
  import("mysql2").catch(() => {
    /* ignore - Sequelize will provide a helpful error at runtime if missing */
  });
}

// Use DATABASE_URL from environment or build from components
const DATABASE_URL =
  process.env.DATABASE_URL ||
  `mysql://${process.env.DB_USER || "root"}:${process.env.DB_PASS || ""}@${
    process.env.DB_HOST || "localhost"
  }:${process.env.DB_PORT || 3306}/${process.env.DB_NAME || "cyber_insurance"}`;

let __sequelize_instance__ = globalThis.__sequelize__ || null;
let __mysql2_driver__ = null;

export function createSequelize() {
  if (__sequelize_instance__) return __sequelize_instance__;

  // If we're on the server, ensure the mysql2 driver is available and pass it explicitly.
  let dialectModule = undefined;
  if (typeof window === "undefined") {
    if (!__mysql2_driver__) {
      try {
        const req = createRequire(import.meta.url);
        __mysql2_driver__ = req("mysql2");
      } catch (e) {
        throw new Error(
          "mysql2 driver not found. Please install it: npm install mysql2"
        );
      }
    }
    dialectModule = __mysql2_driver__;
  }

  __sequelize_instance__ = new Sequelize(DATABASE_URL, {
    dialect: "mysql",
    dialectModule,
    logging: process.env.NODE_ENV !== "production" ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    dialectOptions: {
      charset: "utf8mb4",
      supportBigNumbers: true,
      bigNumberStrings: true,
    },
  });

  if (process.env.NODE_ENV !== "production")
    globalThis.__sequelize__ = __sequelize_instance__;

  return __sequelize_instance__;
}

export function getSequelize() {
  return __sequelize_instance__;
}

// Ensure bundlers and runtime can load mysql2 on the server (ESM-safe)
if (typeof window === "undefined") {
  try {
    const req = createRequire(import.meta.url);
    req("mysql2");
  } catch {
    // ignore; Sequelize will throw a helpful error if truly missing
  }
}

export default createSequelize;
