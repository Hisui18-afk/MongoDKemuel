import dotenv from "dotenv";
import { MongoClient } from "mongodb";
dotenv.config();

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set in .env");

const client = new MongoClient(uri, {});

let db = null;

export async function connectToMongo() {
  if (!db) {
    await client.connect();
    db = client.db("inventory_db");
    console.log("Connected to MongoDB");
  }
  return db;
}

export function getDb() {
  if (!db) throw new Error("Call connectToMongo() first");
  return db;
}

export async function closeMongo() {
  await client.close();
}
