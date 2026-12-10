import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is missing in .env.local");
}

let clientPromise = globalThis._mongoClientPromise;

if (!clientPromise) {
  clientPromise = new MongoClient(uri).connect();
  globalThis._mongoClientPromise = clientPromise;
}

export default clientPromise;