import "server-only";
import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;

/* Cached across Fast Refresh in dev so editing a route file doesn't open a
   fresh connection on every reload. */
declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function connect(): Promise<MongoClient> {
  if (!uri) throw new Error("MONGODB_URI is not set");
  return new MongoClient(uri).connect();
}

let clientPromise: Promise<MongoClient>;
if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) global._mongoClientPromise = connect();
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = connect();
}

export async function getDb(): Promise<Db> {
  const client = await clientPromise;
  return client.db(); // database name comes from the URI path
}
