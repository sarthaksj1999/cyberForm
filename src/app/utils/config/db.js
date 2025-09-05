// import mongoose from "mongoose";
// import { conf } from "./conf";

// const MONGO_URI = conf.mongoURI;

// if (!MONGO_URI) throw new Error("MONGO_URI is not defined in .env file");

// // 🌎 Global caching to prevent multiple connections
// let cached = global.mongoose || { conn: null, promise: null };

// const connectDB = async () => {
//   if (cached.conn) {
//     console.log("Using existing MongoDB connection");
//     return cached.conn;
//   }

//   if (!cached.promise) {
//     console.log("Creating new MongoDB connection...");
//     cached.promise = mongoose.connect(MONGO_URI).then((mongoose) => mongoose);
//   }

//   cached.conn = await cached.promise;
//   return cached.conn;
// };

// // 🔄 Store global object to reuse connection
// global.mongoose = cached;

// export default connectDB;

import { initializeDatabase, getModels } from "./init.js";

// connectDB maintained for compatibility with existing code.
// It performs lazy initialization and returns the models cache.
const connectDB = async () => {
  await initializeDatabase();
  return getModels();
};

export default connectDB;
